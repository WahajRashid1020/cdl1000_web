import { useStateValue } from "../context/GlobalContextProvider";
import { AutoComplete, Form, Input, message } from "antd";
import { useEffect, useState } from "react";
import usePlacesAutocomplete, {
  getDetails,
  getGeocode,
  getLatLng,
} from "use-places-autocomplete";
import apiRequest from "./apiRequest";
const CdlAutocomplete = ({
  icon,
  placeholder,
  types = false,
  addressType,
  cacheKey,
  address,
  isEdit = false,
  onBlur,
  height = 60,
  border = "1px solid #939393",
}) => {
  const [{ originState }, dispatch] = useStateValue();
  const [isPostal, setIsPostal] = useState(false);
  function isNumeric(str) {
    if (typeof str != "string") return false;
    return !isNaN(str) && !isNaN(parseFloat(str));
  }
  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
    clearSuggestions,
  } = usePlacesAutocomplete({
    callbackName: "initMap",
    requestOptions: {
      componentRestrictions: { country: ["us"] },
      types: types ? ["(cities)"] : [],
    },

    debounce: 300,
    cache: 24 * 60 * 60,
    cacheKey: cacheKey,
  });
  useEffect(() => {
    if (isEdit) {
      setValue(address);
    }
  }, [isEdit,address]);
  const handleInput = (e) => {
    if (e.length <= 0) {
      dispatch({
        type: addressType,
        state: undefined,
        city: undefined,
        address: undefined,
        lat: undefined,
        lng: undefined,
        postal: undefined,
      });
   
      setIsPostal(false);
      setValue(e);
    } else if (isNumeric(e)) {
      dispatch({
        type: addressType,
        postal: e,
      });
      setIsPostal(true);
      setValue(e);
      e.length === 5 ? verifyPostal(e) : null;
    } else if(addressType === "SET_DESTINATION") {
      setValue(e);
    }
    else{
      setValue(e);
    }
  };
  const verifyPostal = async (value) => {
    const response = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "get",
      url: `/verify_postal_code/${value}`,
    });

    if (response === false) {
      setValue();
      dispatch({
        type: addressType,
        postal: undefined,
      });
      setIsPostal(false);
    }
  };
  const handleSelect = (description) => {
    const parameter = {
      placeId: description.split("/")[1],
      fields: ["address_components", "formatted_address"],
    };
    setValue(description.split("/")[0], false);
    clearSuggestions();

    getDetails(parameter)
      .then((place) => {
        let addressObj = {
          state: "",
          city: "",
          address: "",
        };
        place?.address_components?.map(async (e, index) => {
          if (e?.types[0] === "administrative_area_level_1") {
            if (
              place?.address_components[index]?.short_name !== null ||
              typeof place?.address_components[index]?.short_name !==
                "undefined"
            ) {
              addressObj.state = place?.address_components[index]?.short_name;
            }
          } else if (e?.types[0] === "locality") {
            if (
              place?.address_components[index]?.long_name != null ||
              typeof place?.address_components[index]?.long_name != "undefined"
            ) {
              addressObj.city = place?.address_components[index]?.short_name;
            } else if (e?.types[0] === "sublocality_level_1") {
              if (
                place?.address_components[index]?.long_name === "Brooklyn" ||
                place?.address_components[index]?.long_name === "Manhattan" ||
                place?.address_components[index]?.long_name === "The Bronx" ||
                place?.address_components[index]?.long_name === "Queens" ||
                place?.address_components[index]?.long_name === "Staten Island"
              ) {
                addressObj.city = "New York";
              } else {
                addressObj.city = "New York";
              }
            }
          } else if (e?.types[0] === "street_number") {
            if (
              place?.address_components[index]?.long_name != null ||
              typeof place?.address_components[index]?.long_name != "undefined"
            ) {
              addressObj.city = place?.address_components[index]?.short_name;
            } else if (e?.types[0] === "sublocality_level_1") {
              if (
                place?.address_components[index]?.long_name === "Brooklyn" ||
                place?.address_components[index]?.long_name === "Manhattan" ||
                place?.address_components[index]?.long_name === "The Bronx" ||
                place?.address_components[index]?.long_name === "Queens" ||
                place?.address_components[index]?.long_name === "Staten Island"
              ) {
                addressObj.city = "New York";
              } else {
                addressObj.city = "";
              }
            }
          }
        });
        getGeocode({ address: description }).then((results) => {
          const { lat, lng } = getLatLng(results[0]);
          // alert(place.formatted_address)
          dispatch({
            type: addressType,
            city: addressObj.city,
            state: addressObj.state,
            address: place.formatted_address,
            lat: lat,
            lng: lng,
          });
        });
      })
      .catch((error) => {
        console.log("Error: ", error);
      });
  };
  return (
    <div>
      <AutoComplete
        maxLength={isPostal ? "5" : null}
        value={value}
        options={
          isPostal
            ? ""
            : data.map((e) => {
                return {
                  label: e.description,
                  value: e.description + "/" + e.place_id,
                };
              })
        }
        style={{
          width: "100%",
          border: border,
          marginTop: 9,
        }}
        onSelect={(e) => handleSelect(e)}
        onChange={handleInput}
        onBlur={onBlur}
        onKeyDown={(e) =>
          e.key === "Enter"
            ? data.length > 1
              ? null
              : handleSelect(`${data[0].description}/${data[0].place_id}`)
            : null
        }
        disabled={!ready}
        
      >

        <Input
          style={{
            height: height,
            border: "none",
          }}
          size="large"
          placeholder={placeholder}
          prefix={icon}
        />
      </AutoComplete>
   

    </div>
  );
};

export default CdlAutocomplete;
