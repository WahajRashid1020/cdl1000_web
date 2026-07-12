import React, { useEffect, useState } from "react";
import GoogleMapReact from "google-map-react";
import DarkMap from "./DarkMap.json";
import { decode, encode } from "@googlemaps/polyline-codec";
const CDLMap = ({ polyline, calculationData }) => {
  let directionsDisplay;
  let flightPath;
  let marker = [];
  let labelIndex = 0;
  const labels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  useEffect(() => {
    removeMap();
  }, [polyline]);
  const defaultProps = {
    center: {
      lat: 42.9225218,
      lng: -95.2769278,
    },
    zoom: 2,
  };
  const getMapBounds = () => {
    var path = decode(polyline, 5);
    let x = [];
    for (let i = 0; i < path.length; i++) {
      const ff = path[i];
      x.push({ lat: ff[0], lng: ff[1] });
    }

    return x;
  };
  const handleApiLoaded = (map, maps) => {
    directionsDisplay = new maps.DirectionsRenderer();
    directionsDisplay.setOptions({
      polylineOptions: {
        strokeColor: "#fa4515",
        strokeWeight: "4",
        strokeOpacity: "0.7",
      },
      // draggable: true,
    });
    flightPath = new maps.Polyline({
      path: getMapBounds(),
      geodesic: true,
      strokeColor: "#fa4515",
      strokeOpacity: 1.0,
      strokeWeight: 4,
    });
    const marklat = [
      {
        lat: calculationData.from_address_lat,
        lng: calculationData.from_address_long,
      },
      {
        lat: calculationData.to_address_lat,
        lng: calculationData.to_address_long,
      },
    ];
    for (let index = 0; index < marklat.length; index++) {
      const element = marklat[index];
      marker[index] = new maps.Marker({
        position: { lat: element.lat, lng: element.lng },
        label: {
          text: labels[labelIndex++ % labels.length],
          // color: "orange",
          // fontWeight: "bold",
          // fontSize: "34px",
        },

        // icon: {
        //   path: maps.SymbolPath.CIRCLE,
        //   fillColor: "transparent",
        //   fillOpacity: 0,
        //   strokeColor: "orange",
        //   strokeWeight: 2,
        //   scale: 20,
        // },
      });
      marker[index].setMap(map);
    }

    directionsDisplay.setMap(map);
    flightPath.setMap(map);
    zoomToObject(flightPath, map, maps);
  };
  const removeMap = () => {
    flightPath?.setMap(null);
    directionsDisplay?.setMap(map);

    // if (marker !== undefined) {
    //   marker.map((e) => e.setMap(null));
    // }
  };
  function zoomToObject(obj, map, maps) {
    var bounds = new maps.LatLngBounds();
    var points = obj.getPath().getArray();
    for (var n = 0; n < points.length; n++) {
      bounds.extend(points[n]);
    }
    map.fitBounds(bounds);
  }
  return (
    <div style={{ height: "300px", width: "100%", marginBottom: "1.5rem" }}>
      <GoogleMapReact
        debounced
        bootstrapURLKeys={{ key: process.env.NEXT_PUBLIC_WEB_GOOGLE_APIKEY }}
        defaultCenter={defaultProps.center}
        defaultZoom={defaultProps.zoom}
        yesIWantToUseGoogleMapApiInternals
        onGoogleApiLoaded={({ map, maps }) => {
          handleApiLoaded(map, maps);
        }}
        options={{
          styles: DarkMap,
        }}
      />
    </div>
  );
};

export default CDLMap;
