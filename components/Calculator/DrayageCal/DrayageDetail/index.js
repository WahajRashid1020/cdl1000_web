import {
  Col,
  Row,
  Button,
  Modal,
  Collapse,
  Segmented,
  Select,
  InputNumber,
} from "antd";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { BiChevronDown, BiChevronUp, BiEditAlt } from "react-icons/bi";
import { FaTruckLoading } from "react-icons/fa";
import apiRequest from "../../../../common/apiRequest";
import {
  MdAddRoad,
  MdOutlineLocationOn,
  MdLocalShipping,
  MdImportExport,
} from "react-icons/md";
import { FaCircle, FaWeightHanging } from "react-icons/fa";
import { useRouter } from "next/router";
import PayNowBanner from "../../PayNowBanner";
import PromoCodeInput from "../../../../common/promoCode";
import { useStateValue } from "../../../../context/GlobalContextProvider";
import { FiCalendar, FiTruck, FiAlertTriangle } from "react-icons/fi";
import CDLMap from "../../CDLMap";
import CdlAutocomplete from "../../../../common/CdlAutocomplete";
import SignupEmail from "../../SignupEmail";
import { TbContainer } from "react-icons/tb";
const Heading = styled.div`
  font-size: 14px;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  text-align: left;
  margin-left: 0.5rem;
  margin-top: 0.75rem;
  display: flex;
  flex-direction: row;
  align-items: center;
`;
const Detail = styled.div`
  font-size: 14px;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  text-align: left;

  margin-left: 1rem;
  padding-left: 0.75rem;
`;
const SelectStyled = styled(Select)`
  padding-block: 0.7rem;
  width: 100%;
  border: none;
`;

const SubHeading = styled.div`
  font-size: 13pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  text-align: left;
  margin-left: 0.5rem;
`;
const Pricing = styled.div`
  font-size: 13pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  text-align: right;
  margin-right: 0.5rem;
`;
const ButtonContWeb = styled.div`
  margin-top: 1rem;
`;
const CalButton = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
  width: 100%;
`;

const DrayageDetail = ({ data, pref, setThank, user }) => {
  const router = useRouter();
  const [paynow_click, setPaynow_click] = useState(false);
  const [loader, setLoader] = useState(false);
  const [paynow, setPaynow] = useState(true);
  const [containerData, setContainerData] = useState([]);
  const [containerSizeData, setContainerSizeData] = useState([]);
  const [chassisData, setChassisData] = useState([]);
  // const [classesData, setClassesData] = useState([]);
  // const [subClassesData, setSubClassesData] = useState(undefined);
  const [
    {
      originState,
      originAddress,
      originLat,
      originLng,
      destinationState,
      destinationAddress,
      destinationLat,
      destinationLng,
      returnState,
      returnAddress,
      returnLat,
      returnLng,
      promoCode,
      promoData,
      tripType,
      commodity,
      unloadingType,
      container,
      containerSize,
      chassis,
      chassisDays,
      weight,
      hazmat,
      hazmatClass,
      hazmatSubClass,
    },
    dispatch,
  ] = useStateValue({ tripType: "I" });
  const [isEdit, setIsEdit] = useState({
    origin: false,
    destination: false,
    return: false,
    tripType: false,
    unloadType: false,
    hazmat: false,
    hazmatClass: false,
    hazmatSubClass: false,
    weight: false,
    commodity: false,
    container: false,
    containerSize: false,
    chassis: false,
    chassisDays: false,
    promo: false,
  });
  const defaultFun = async () => {
    setLoader(true)
    await dispatch({
      type: "SET_DRAYAGE",
      tripType: data?.trip_type,
      commodity: [data?.commodities],
      unloadingType: data?.unload_type,
      hazmat:
        data.calculation_breakdown["Hazmat Price"] === "0.00" ? false : true,
      weight: data?.weight,
      container: data?.fk_container.fk_container.id,
      containerSize: data?.fk_container.id,
      chassis: data?.fk_chassis?.id,
      chassisDays: data?.chassis_days,
    });
    await dispatch({
      type: "SET_ORIGIN",
      state: data?.from_state_code,
      address: data?.from_address,
      lat: data?.from_address_lat,
      lng: data?.from_address_long,
    });
    await dispatch({
      type: "SET_DESTINATION",
      state: data?.to_state_code,
      address: data?.to_address,
      lat: data?.to_address_lat,
      lng: data?.to_address_long,
    });
    await dispatch({
      type: "SET_RETURN",
      state: data?.return_state_code,
      address: data?.return_address,
      lat: data?.return_address_lat,
      lng: data?.return_address_long,
    });
    setInterval(() => setLoader(false), 1000);
  };
  useEffect(() => {
    defaultFun();
  }, [data]);
  useEffect(() => {
    const fetch = async () => {
      setLoader(true);
      const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "get",
        url: `chassis`,
      });
      if (result?.status === 200 || result?.status === 201) {
        setChassisData(result.data.data);
        setLoader(false);
      } else {
        return false;
      }
      setLoader(false);
    };

    const fetchTwo = async () => {
      setLoader(true);
      const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "get",
        url: `containers`,
      });
      if (result?.status === 200 || result?.status === 201) {
        setContainerData(result.data.data);
        for (let i = 0; i < result.data.data.length; i++) {
          const element = result.data.data[i];
          if (element?.is_default === true) {
            // await dispatch({ type: "SET_DRAYAGE", container: element?.id });
            handleSelectContainer(element?.id);
          }
        }

        setLoader(false);
      } else {
        return false;
      }
      setLoader(false);
    };
    // const fetchThree = async () => {
    //   setLoader(true);
    //   const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
    //     method: "get",
    //     url: `hazmat_classes`,
    //   });
    //   if (result?.status === 200 || result?.status === 201) {
    //     setClassesData(result.data.data);
    //     setLoader(false);
    //   } else {
    //     return false;
    //   }
    //   setLoader(false);
    // };
    fetch();
    fetchTwo();
    // fetchThree();
  }, []);

  const handleSelectContainer = async (e) => {
    setLoader(true);
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "get",
      url: `container_size/${e}`,
    });
    if (result?.status === 200 || result?.status === 201) {
      setContainerSizeData(result.data.data);
      // for (let i = 0; i < result.data.data.length; i++) {
      //   const element = result.data.data[i];
      //   if (element?.is_default === true) {
      //     dispatch({ type: "SET_CONTAINERSIZE", containerSize: element?.id });
      //   }
      // }
      setLoader(false);
    } else {
      return false;
    }
    setLoader(false);
  };

  const onFinish = async () => {
    // check condition for trip type
    const body = {
      fk_promo_code_id: promoCode ? promoData?.id : null,
      from_address_lat: tripType === "I" ? originLat : returnLat,
      from_address_long: tripType === "I" ? originLng : returnLng,
      from_state_code: tripType === "I" ? originState : returnState,
      from_address: tripType === "I" ? originAddress : returnAddress,
      to_address_lat: destinationLat,
      to_address_long: destinationLng,
      to_state_code: destinationState,
      to_address: destinationAddress,
      return_address_lat: tripType === "E" ? returnLat : originLat,
      return_address_long: tripType === "E" ? returnLng : originLng,
      return_state_code: tripType === "E" ? returnState : originState,
      return_address: tripType === "E" ? returnAddress : originAddress,
      trip_type: tripType,
      unload_type: unloadingType,
      container_size: containerSize,
      chassis_id: chassis,
      chassis_tag: "RC",
      chassis_days: parseInt(chassisDays),
      company_name: data.fk_customer?.company_name,
      weight: weight,
      name: data.fk_customer?.name,
      address: data.fk_customer?.company_address,
      email: data.fk_customer?.email,
      phone: data.fk_customer?.phone,
      commodities: commodity?.toString(),
      hazmat: hazmat,
      hazmat_class: hazmat ? hazmatClass : null,
      hazmat_sub_class: hazmat ? hazmatSubClass : null,
    };
    if (tripType === "E") {
      // check condition for pickup or return location
      if (originLat === undefined && returnLat === undefined) {
        Modal.error({
          title: "Please fill Pickup or Return locations.",
        });
      } else {
        if (
          destinationLat === undefined ||
          destinationAddress === undefined ||
          destinationLng === undefined
        ) {
          Modal.error({
            title: "Please fill Loading Location.",
          });
        } else {
          setLoader(true);
          if (destinationAddress !== returnAddress) {
            const result = await apiRequest(
              process.env.NEXT_PUBLIC_CALCULATORS,
              {
                method: "post",
                url: "drayage",
                data: body,
              }
            );
            if (result.status === 200) {
              await dispatch({
                type: "SET_DRAYAGE_DATA",
                drayageData: result.data?.data,
              });
              if (promoCode) {
                dispatch({
                  type: "SET_PROMO",
                  promoCode: promoCode,
                  promoData: {
                    id: result.data?.id,
                    discounted: result.data?.discounted,
                    total_amount: result.data?.total_amount,
                    amount_after_promo_discount:
                      result.data?.amount_after_promo_discount,
                    amount_after_complete_discount:
                      result.data?.amount_after_complete_discount,
                    total_discount: result.data?.total_discount,
                  },
                });
              }
              dispatch({ type: "SET_CURRENT", current: 1 });
            } else {
              setLoader(false);
              return false;
            }
          } else {
            Modal.error({
              title: "Both Addresses are same",
            });
          }
          setLoader(false);
        }
      }
    } else {
      const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "post",
        url: "drayage",
        data: body,
      });
      if (result.status === 200) {
        await dispatch({
          type: "SET_DRAYAGE_DATA",
          drayageData: result.data?.data,
        });
        if (promoCode) {
          dispatch({
            type: "SET_PROMO",
            promoCode: promoCode,
            promoData: {
              id: result.data?.id,
              discounted: result.data?.discounted,
              total_amount: result.data?.total_amount,
              amount_after_promo_discount:
                result.data?.amount_after_promo_discount,
              amount_after_complete_discount:
                result.data?.amount_after_complete_discount,
              total_discount: result.data?.total_discount,
            },
          });
        }
        dispatch({ type: "SET_CURRENT", current: 1 });
      }

      if (
        originLat === undefined ||
        destinationLat === undefined ||
        destinationAddress === undefined ||
        destinationLng === undefined
      ) {
        Modal.error({
          title: "Please fill Container Pickup Location or Unloading Location.",
        });
      } else {
        setLoader(true);
        if (originAddress !== destinationAddress) {
          const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
            method: "post",
            url: "drayage",
            data: body,
          });
          if (result.status === 200) {
            await dispatch({
              type: "SET_DRAYAGE_DATA",
              drayageData: result.data?.data,
            });
            dispatch({ type: "SET_CURRENT", current: 1 });
          } else {
            setLoader(false);
            return false;
          }
        } else {
          Modal.error({
            title: "Both Addresses are same",
          });
        }
        setLoader(false);
      }
    }
  };

  return (
    <>
      <Row style={{ backgroundColor: "white" }} justify="center">
        <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
          {loader ? null : (
            <CDLMap polyline={data?.polyline} calculationData={data} />
          )}
          <Row justify="center">
            <Col
              xs={20}
              sm={20}
              md={{ span: 12, offset: 0 }}
              lg={{ span: 12, offset: 0 }}
              xl={{ span: 12, offset: 0 }}
              xxl={{ span: 12, offset: 0 }}
            >
              <Row gutter={[20, 0]}>
                {data?.trip_type === "E" ? (
                  <>
                    <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                      <Heading>
                        {" "}
                        <MdOutlineLocationOn
                          style={{ marginRight: "0.25rem" }}
                        />
                        To Address
                        <BiEditAlt
                          style={{
                            cursor: "pointer",
                            marginLeft: "0.25rem",
                          }}
                          onClick={() =>
                            setIsEdit({
                              ...isEdit,
                              destination: isEdit.destination ? false : true,
                              return: isEdit.return ? false : true,
                            })
                          }
                        />
                      </Heading>

                      {isEdit?.destination ? (
                        <CdlAutocomplete
                          placeholder="Destination City, State"
                          cacheKey="drayage"
                          addressType="SET_DESTINATION"
                          address={data?.to_address}
                          isEdit={isEdit.destination}
                          // onBlur={(e) => {
                          //   if (originAddress !== destinationAddress) {
                          //     onFinish();
                          //     setIsEdit({
                          //       ...isEdit,
                          //       destination: false,
                          //     });
                          //   } else {
                          //     Modal.error({
                          //       title: "origin and destionatior are same",
                          //     });
                          //     setIsEdit({
                          //       ...isEdit,
                          //       destination: false,
                          //     });
                          //   }
                          // }}
                          border="none"
                          height={30}
                        />
                      ) : (
                        <Detail>{data?.to_address}</Detail>
                      )}
                    </Col>
                    <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                      <Heading>
                        {" "}
                        <MdOutlineLocationOn
                          style={{ marginRight: "0.25rem" }}
                        />
                        Return Address
                        {/* <TbEdit
                          style={{
                            cursor: "pointer",
                            marginLeft: "0.25rem",
                          }}
                          onClick={() =>
                            setIsEdit({
                              ...isEdit,
                              return: isEdit.return ? false : true,
                            })
                          }
                        /> */}
                      </Heading>
                      {isEdit?.return ? (
                        <CdlAutocomplete
                          placeholder="Return City, State"
                          cacheKey="drayage"
                          addressType="SET_RETURN"
                          address={data?.return_address}
                          isEdit={isEdit.return}
                          onBlur={(e) => {
                            if (originAddress !== destinationAddress) {
                              onFinish();
                              setIsEdit({
                                ...isEdit,
                                return: false,
                                destination: false,
                              });
                            } else {
                              Modal.error({
                                title: "origin and destionatior are same",
                              });
                              setIsEdit({
                                ...isEdit,
                                return: false,
                                destination: false,
                              });
                            }
                          }}
                          border="none"
                          height={30}
                        />
                      ) : (
                        <Detail>{data?.return_address}</Detail>
                      )}
                    </Col>
                  </>
                ) : (
                  <>
                    <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                      <Heading>
                        {" "}
                        <MdOutlineLocationOn
                          style={{ marginRight: "0.25rem" }}
                        />
                        From Address
                        <BiEditAlt
                          style={{
                            cursor: "pointer",
                            marginLeft: "0.25rem",
                          }}
                          onClick={() =>
                            setIsEdit({
                              ...isEdit,
                              origin: isEdit.origin ? false : true,
                              destination: isEdit.destination ? false : true,
                            })
                          }
                        />
                      </Heading>
                      {isEdit?.origin ? (
                        <CdlAutocomplete
                          placeholder="Origin City, State"
                          cacheKey="drayage"
                          addressType="SET_ORIGIN"
                          address={data?.from_address}
                          isEdit={isEdit.origin}
                          // onBlur={(e) => {
                          //   if (originAddress !== destinationAddress) {
                          //     onFinish();
                          //     setIsEdit({
                          //       ...isEdit,
                          //       origin: false,
                          //     });
                          //   } else {
                          //     Modal.error({
                          //       title: "origin and destionatior are same",
                          //     });
                          //     setIsEdit({
                          //       ...isEdit,
                          //       origin: false,
                          //     });
                          //   }
                          // }}
                          border="none"
                          height={30}
                        />
                      ) : (
                        <Detail>{data?.from_address} </Detail>
                      )}
                    </Col>
                    <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                      <Heading>
                        {" "}
                        <MdOutlineLocationOn
                          style={{ marginRight: "0.25rem" }}
                        />
                        To Address
                        {/* <BiEditAlt
                          style={{
                            cursor: "pointer",
                            marginLeft: "0.25rem",
                          }}
                          onClick={() =>
                            setIsEdit({
                              ...isEdit,
                              destination: isEdit.destination ? false : true,
                            })
                          }
                        /> */}
                      </Heading>
                      {isEdit?.destination ? (
                        <CdlAutocomplete
                          placeholder="Destination City, State"
                          cacheKey="drayage"
                          addressType="SET_DESTINATION"
                          address={data?.to_address}
                          isEdit={isEdit.destination}
                          onBlur={(e) => {
                            if (originAddress !== destinationAddress) {
                              onFinish();
                              setIsEdit({
                                ...isEdit,
                                destination: false,
                                origin: false,
                              });
                            } else {
                              Modal.error({
                                title: "origin and destionatior are same",
                              });
                              setIsEdit({
                                ...isEdit,
                                destination: false,
                                origin: false,
                              });
                            }
                          }}
                          border="none"
                          height={30}
                        />
                      ) : (
                        <Detail>{data?.to_address}</Detail>
                      )}
                    </Col>
                  </>
                )}
              </Row>

              <Row gutter={[20, 0]}>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <MdImportExport style={{ marginRight: "0.25rem" }} />
                    Type
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          tripType: isEdit.tripType ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.tripType ? (
                    <Segmented
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          tripType: false,
                        });
                        onFinish();
                      }}
                      value={tripType}
                      size="large"
                      options={[
                        { label: "Export", value: "E" },
                        { label: "Import", value: "I" },
                      ]}
                      onChange={(e) =>
                        dispatch({ type: "SET_TRIPTYPE", tripType: e })
                      }
                    />
                  ) : (
                    <Detail>
                      {data?.trip_type === "E" ? "Export" : "Import"}
                    </Detail>
                  )}
                </Col>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <MdAddRoad style={{ marginRight: "0.25rem" }} />
                    Distance
                  </Heading>
                  <Detail>{data?.distance}mi</Detail>
                </Col>
              </Row>
              <Row gutter={[20, 0]}>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <FiTruck style={{ marginRight: "0.25rem" }} />
                    Commodities{" "}
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          commodity: isEdit.commodity ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.commodity ? (
                    <SelectStyled
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          commodity: false,
                        });
                        onFinish();
                      }}
                      value={commodity}
                      showSearch
                      size="large"
                      mode="tags"
                      getPopupContainer={(trigger) => trigger.parentNode}
                      optionFilterProp="children"
                      placeholder="Commodities"
                      onChange={(e) =>
                        dispatch({ type: "SET_COMMODITY", commodity: e })
                      }
                    ></SelectStyled>
                  ) : (
                    data?.commodities
                      ?.split(",")
                      ?.map((e, i) => <Detail key={i}>{e}</Detail>)
                  )}
                </Col>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <FaTruckLoading style={{ marginRight: "0.25rem" }} />
                    UnloadingType{" "}
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          unloadType: isEdit.unloadType ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.unloadType ? (
                    <Segmented
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          unloadType: false,
                        });
                        onFinish();
                      }}
                      value={unloadingType}
                      size="large"
                      options={[
                        { label: "Live", value: "Live" },
                        { label: "Drop and Hook", value: "Drop and Hook" },
                      ]}
                      onChange={(e) =>
                        dispatch({ type: "SET_UNLOADTYPE", unloadingType: e })
                      }
                    />
                  ) : (
                    <Detail>{data?.unload_type}</Detail>
                  )}
                </Col>
              </Row>

              {/* container */}
              <Row gutter={[20, 0]}>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <MdLocalShipping style={{ marginRight: "0.25rem" }} />
                    Container Type{" "}
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          container: isEdit.container ? false : true,
                          containerSize: isEdit.containerSize ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.container ? (
                    <SelectStyled
                      // onBlur={() => {
                      //   setIsEdit({
                      //     ...isEdit,
                      //     container: false,
                      //     containerSize: false,
                      //   });
                      //   onFinish();
                      // }}
                      showSearch
                      value={container}
                      getPopupContainer={(trigger) => trigger.parentNode}
                      optionFilterProp="children"
                      placeholder="Container Type"
                      filterOption={(input, option) =>
                        option.children
                          .toLowerCase()
                          .indexOf(input.toLowerCase()) >= 0
                      }
                      onChange={(e) => {
                        dispatch({ type: "SET_CONTAINER", container: e });
                        handleSelectContainer(e);
                        dispatch({
                          type: "SET_CONTAINERSIZE",
                          containerSize: null,
                        });
                      }}
                    >
                      {containerData?.map((e, i) => (
                        <Select.Option key={i} value={e?.id}>
                          {e?.title}
                        </Select.Option>
                      ))}
                    </SelectStyled>
                  ) : (
                    <Detail>{data?.fk_container.fk_container?.title}</Detail>
                  )}
                </Col>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <MdLocalShipping style={{ marginRight: "0.25rem" }} />
                    Container Size{" "}
                    {/* <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          containerSize: isEdit.containerSize ? false : true,
                        })
                      }
                    /> */}
                  </Heading>
                  {isEdit.containerSize ? (
                    <SelectStyled
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          containerSize: false,
                          container: false,
                        });
                        onFinish();
                      }}
                      showSearch
                      value={containerSize}
                      getPopupContainer={(trigger) => trigger.parentNode}
                      optionFilterProp="children"
                      placeholder="Container Size"
                      filterOption={(input, option) =>
                        option.children
                          .toLowerCase()
                          .indexOf(input.toLowerCase()) >= 0
                      }
                      onChange={(e) => {
                        dispatch({
                          type: "SET_CONTAINERSIZE",
                          containerSize: e,
                        });
                      }}
                    >
                      {containerSizeData?.map((e, i) => (
                        <Select.Option key={i} value={e?.id}>
                          {e.title}
                        </Select.Option>
                      ))}
                    </SelectStyled>
                  ) : (
                    <Detail>{data?.fk_container?.title}</Detail>
                  )}
                </Col>
              </Row>

              {/* weight */}
              <Row gutter={[20, 0]}>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <FiAlertTriangle style={{ marginRight: "0.25rem" }} />
                    Hazmat
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          hazmat: isEdit.hazmat ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.hazmat ? (
                    <Segmented
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          hazmat: false,
                        });
                        onFinish();
                      }}
                      value={hazmat}
                      size="large"
                      options={[
                        { label: "Yes", value: true },
                        { label: "No", value: false },
                      ]}
                      onChange={(e) =>
                        dispatch({ type: "SET_HAZMAT", hazmat: e })
                      }
                    />
                  ) : (
                    <Detail>{hazmat ? "Yes" : "No"}</Detail>
                  )}
                </Col>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <FaWeightHanging style={{ marginRight: "0.25rem" }} />
                    Weight
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          weight: isEdit.weight ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.weight ? (
                    <InputNumber
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          weight: false,
                        });
                        onFinish();
                      }}
                      value={weight}
                      onChange={(e) => {
                        dispatch({ type: "SET_WEIGHT", weight: e });
                      }}
                      controls={false}
                      placeholder="Weight"
                      style={{
                        width: "100%",
                        border: "none",
                      }}
                    />
                  ) : (
                    <Detail
                      style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}
                    >
                      {data?.weight}
                    </Detail>
                  )}
                </Col>
              </Row>

              {/* Hazmat class */}
              {/* {true ? (
            <Row gutter={[20, 0]}>
              <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                <Heading>
                  Hazmat Classes
                  <BiEditAlt
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      setIsEdit({
                        ...isEdit,
                        hazmatClass: isEdit.hazmatClass ? false : true,
                      })
                    }
                  />
                </Heading>
                {isEdit.hazmatClass ? (
                  <SelectStyled
                    showSearch
                    value={hazmatClass}
                    getPopupContainer={(trigger) => trigger.parentNode}
                    optionFilterProp="children"
                    placeholder="Hazmat Class"
                    filterOption={(input, option) =>
                      option.children
                        .toLowerCase()
                        .indexOf(input.toLowerCase()) >= 0
                    }
                    onChange={(e) => {
                      dispatch({ type: "SET_DRAYAGE", hazmatClass: e });
                      if (classesData[e - 1].id === e) {
                        if (classesData[e - 1].sub_classes !== undefined) {
                          setSubClassesData(classesData[e - 1].sub_classes);
                        } else {
                          setSubClassesData(undefined);
                        }
                      }
                    }}
                  >
                    {classesData?.map((e, i) => (
                      <Select.Option key={i} value={e?.id}>
                        {e?.title}
                      </Select.Option>
                    ))}
                  </SelectStyled>
                ) : (
                  <Detail>{data.fk_hazmat_class?.title}</Detail>
                )}
              </Col>
              {subClassesData === undefined ? null : (
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    hazmat Sub Class
                    <BiEditAlt
                      style={{ cursor: "pointer" }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          hazmatSubClass: isEdit.hazmatSubClass ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.hazmatSubClass ? (
                    <SelectStyled
                      value={hazmatSubClass}
                      showSearch
                      size="large"
                      getPopupContainer={(trigger) => trigger.parentNode}
                      optionFilterProp="children"
                      placeholder="Hazmat Sub Class"
                      filterOption={(input, option) =>
                        option.children
                          .toLowerCase()
                          .indexOf(input.toLowerCase()) >= 0
                      }
                      style={{
                        border: "none",
                      }}
                      onChange={(e) => {
                        dispatch({ type: "SET_DRAYAGE", hazmatSubClass: e });
                      }}
                    >
                      {subClassesData?.map((e, i) => (
                        <Select.Option key={i} value={e?.id}>
                          {e?.title}
                        </Select.Option>
                      ))}
                    </SelectStyled>
                  ) : (
                    <Detail>{data.fk_hazmat_sub_class?.title}</Detail>
                  )}
                </Col>
              )}
            </Row>
          ) : null} */}

              {/* chassis */}
              <Row gutter={[20, 0]}>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <TbContainer style={{ marginRight: "0.25rem" }} />
                    Chassis Type{" "}
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          chassis: isEdit.chassis ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.chassis ? (
                    <SelectStyled
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          chassis: false,
                        });
                        onFinish();
                      }}
                      value={chassis}
                      getPopupContainer={(trigger) => trigger.parentNode}
                      showSearch
                      optionFilterProp="children"
                      placeholder="Chassis"
                      onChange={(e) => {
                        dispatch({ type: "SET_CHASSIS", chassis: e });
                        const resp = chassisData?.filter(
                          (i) => e === i.id && i.title === "Self Owned"
                        );
                        if (resp.length > 0) {
                          dispatch({ type: "SET_CHASSISDAYS", chassisDays: 0 });
                        } else {
                          dispatch({ type: "SET_CHASSISDAYS", chassisDays: 2 });
                        }
                      }}
                      filterOption={(input, option) =>
                        option.children
                          .toLowerCase()
                          .indexOf(input.toLowerCase()) >= 0
                      }
                    >
                      {chassisData?.map((e, i) => (
                        <Select.Option key={i} value={e?.id}>
                          {e?.title}
                        </Select.Option>
                      ))}
                    </SelectStyled>
                  ) : (
                    <Detail>{data?.fk_chassis?.title}</Detail>
                  )}
                </Col>
                <Col xs={24} sm={24} md={12} lg={12} xl={12} xxl={12}>
                  <Heading>
                    <FiCalendar style={{ marginRight: "0.25rem" }} />
                    Chassis Days{" "}
                    <BiEditAlt
                      style={{
                        cursor: "pointer",
                        marginLeft: "0.25rem",
                      }}
                      onClick={() =>
                        setIsEdit({
                          ...isEdit,
                          chassisDays: isEdit.chassisDays ? false : true,
                        })
                      }
                    />
                  </Heading>
                  {isEdit.chassisDays ? (
                    <InputNumber
                      onBlur={() => {
                        setIsEdit({
                          ...isEdit,
                          chassisDays: false,
                        });
                        onFinish();
                      }}
                      disabled={chassisDays === 0 ? true : false}
                      onChange={(e) => {
                        e > 0
                          ? dispatch({
                              type: "SET_CHASSISDAYS",
                              chassisDays: e,
                            })
                          : null;
                      }}
                      value={chassisDays}
                      controls={true}
                      placeholder="Chassis Rental Days"
                      style={{
                        width: "100%",
                        border: "none",
                      }}
                    />
                  ) : (
                    <Detail>{data?.chassis_days}</Detail>
                  )}
                </Col>
              </Row>
            </Col>
          </Row>

          <PayNowBanner
            onNetChange={(e) => setPaynow(e.target.value)}
            onPayChange={(e) => setPaynow(e.target.value)}
          />
          <Row justify="center">
            <Col xs={20} sm={20} md={20} lg={20} xl={20} xxl={20}>
              <Row justify="start">
                <Col offset={6} span={12}>
                  <PromoCodeInput id={data?.id} calcType={1} />
                </Col>
              </Row>
              <Row style={{ marginTop: "3rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Price </SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing>
                    ${data?.calculation_breakdown["Base Price"]}
                  </Pricing>
                </Col>
              </Row>
              <Row style={{ marginTop: "0.25rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>FSC (Fuel Surcharges)</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing> ${data?.calculation_breakdown["FSC"]}</Pricing>
                </Col>
              </Row>
              <Row style={{ marginTop: "0.25rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Chassis Price</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  {/* Update data */}
                  <Pricing>
                    {parseFloat(data?.calculation_breakdown["Chassis Price"])
                      ? "$" + data?.calculation_breakdown["Chassis Price"]
                      : "N/A"}
                  </Pricing>
                </Col>
              </Row>
              <Row style={{ marginTop: "0.25rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Overweight Price</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  {/* Update data */}

                  <Pricing>
                    {parseFloat(data?.calculation_breakdown["Overweight Price"])
                      ? "$" + data?.calculation_breakdown["Overweight Price"]
                      : "N/A"}
                  </Pricing>
                </Col>
              </Row>
              <Row style={{ marginTop: "0.25rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  {/* Fixed Type Refeer to Reefer */}
                  <SubHeading>Reefer Charges</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  {/* Update data */}

                  <Pricing>
                    {parseFloat(data?.calculation_breakdown["Reefer Price"])
                      ? "$" + data?.calculation_breakdown["Reefer Price"]
                      : "N/A"}
                  </Pricing>
                </Col>
              </Row>
              <Row style={{ marginTop: "0.25rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Hazmat Charges</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing>
                    {/* Update data */}
                    {parseFloat(data?.calculation_breakdown["Hazmat Price"])
                      ? "$" + data?.calculation_breakdown["Hazmat Price"]
                      : "N/A"}
                  </Pricing>
                </Col>
              </Row>
              <Row style={{ marginTop: "0.25rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Sub-total Amount</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing style={{ color: "#fa4314", fontWeight: "bold" }}>
                    ${data?.formatted_dollar_amount}{" "}
                  </Pricing>
                </Col>
              </Row>

              <div style={{ marginBlock: "0.25rem", marginRight: "-30px" }}>
                <Collapse
                  ghost
                  expandIconPosition="end"
                  expandIcon={(e) =>
                    e.isActive ? (
                      <BiChevronUp size={24} />
                    ) : (
                      <BiChevronDown size={24} />
                    )
                  }
                >
                  <Collapse.Panel
                    header={<SubHeading>Discount</SubHeading>}
                    key="1"
                    extra={
                      <Pricing>
                        {paynow
                          ? promoCode
                            ? "- $" + promoData?.total_discount
                            : "- $" + data?.pay_now_discount
                          : promoCode
                          ? "- $" + promoData?.discounted
                          : "$0.00"}
                      </Pricing>
                    }
                  >
                    <Row style={{ marginTop: "0.25rem", marginRight: "30px" }}>
                      <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <SubHeading>Pay Now Discount</SubHeading>
                      </Col>
                      <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Pricing>
                          {paynow ? "- $" + data?.pay_now_discount : "$0.00"}
                        </Pricing>
                      </Col>
                    </Row>
                    <Row style={{ marginTop: "0.25rem", marginRight: "30px" }}>
                      <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <SubHeading>Promo Code Discount</SubHeading>
                      </Col>
                      <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                        <Pricing>
                          {promoCode ? "- $" + promoData?.discounted : "$0.00"}
                        </Pricing>
                      </Col>
                    </Row>
                  </Collapse.Panel>
                </Collapse>
              </div>
              <Row style={{ marginTop: "0.25rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Final Amount</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing style={{ color: "#fa4314", fontWeight: "bold" }}>
                    $
                    {paynow
                      ? promoCode
                        ? promoData?.amount_after_complete_discount
                        : data?.after_pay_now_discount
                      : !promoCode
                      ? data?.formatted_dollar_amount
                      : promoData?.amount_after_promo_discount}
                  </Pricing>
                </Col>
              </Row>

              <ButtonContWeb>
                {paynow ? (
                  <Row justify="space-between" gutter={10}>
                    <CalButton
                      size="large"
                      htmlType="submit"
                      style={{
                        width: "48%",
                        backgroundColor: "white",
                        color: "#fa4515",
                      }}
                      onClick={async () => {
                        setLoader(true);

                        const body = {
                          pref: data?.data?.calculations?.pref
                            ? data?.data?.calculations?.pref
                            : pref,
                          calculator_id: data.id,
                          calculator_type: 1,
                        };
                        const result = await apiRequest(
                          process.env.NEXT_PUBLIC_CALCULATORS,
                          {
                            method: "post",
                            url: "get_in_touch",
                            data: body,
                          }
                        );
                        if (result.status === 200 || result.status === 201) {
                          Modal.success({
                            title: result.data.message
                              ?.split("*")
                              ?.map((item, i) => (
                                <div key={i}>
                                  {item}
                                  {"\n"}
                                </div>
                              )),
                            onOk: () => window.location.reload(),
                          });
                          setLoader(false);
                        } else {
                          setLoader(false);
                          return false;
                        }
                      }}
                      loading={loader}
                    >
                      CONTACT NOW
                    </CalButton>
                    <CalButton
                      size="large"
                      type="primary"
                      htmlType="submit"
                      style={{ width: "48%" }}
                      loading={loader}
                      onClick={async () => {
                        // removed api call
                        dispatch({ type: "SET_CURRENT", current: 2 });
                      }}
                    >
                      PAY
                    </CalButton>
                  </Row>
                ) : (
                  <Row justify="space-between" gutter={10}>
                    <CalButton
                      size="large"
                      htmlType="submit"
                      loading={loader}
                      style={{
                        width: "48%",
                        backgroundColor: "white",
                        color: "#fa4515",
                      }}
                      onClick={async () => {
                        setLoader(true);

                        const body = {
                          pref: data?.data?.calculations?.pref
                            ? data?.data?.calculations?.pref
                            : pref,
                          calculator_id: data.id,
                          calculator_type: 1,
                        };
                        const result = await apiRequest(
                          process.env.NEXT_PUBLIC_CALCULATORS,
                          {
                            method: "post",
                            url: "get_in_touch",
                            data: body,
                          }
                        );
                        if (result.status === 200 || result.status === 201) {
                          Modal.success({
                            title: result.data.message
                              ?.split("*")
                              ?.map((item, i) => (
                                <div key={i}>
                                  {item}
                                  {"\n"}
                                </div>
                              )),
                            onOk: () => window.location.reload(),
                          });
                          setLoader(false);
                        } else {
                          setLoader(false);
                          return false;
                        }
                      }}
                    >
                      CONTACT NOW
                    </CalButton>
                    <CalButton
                      size="large"
                      type="primary"
                      htmlType="submit"
                      style={{ width: "48%" }}
                      loading={loader}
                      onClick={async () => {
                        setLoader(true);
                        const body = {
                          pref: pref,
                          id: data?.id,
                          calculator_type: 1,
                        };
                        const result = await apiRequest(
                          process.env.NEXT_PUBLIC_CALCULATORS,
                          {
                            method: "post",
                            url: "pay_later",
                            data: body,
                          }
                        );
                        if (result.status === 200 || result.status === 201) {
                          setLoader(false);

                          Modal.success({
                            content: result?.data?.message,
                            onOk: () => {
                              setThank(true);
                            },
                          });
                        } else {
                          setLoader(false);
                        }
                      }}
                    >
                      SUBMIT
                    </CalButton>
                  </Row>
                )}
              </ButtonContWeb>
              {user === null ? (
                <SignupEmail />
              ) : (
                <div style={{ marginBottom: "2rem" }}></div>
              )}
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default DrayageDetail;
