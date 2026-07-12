import { Badge, Card, Col, Row } from "antd";
import React from "react";
import { AiFillDollarCircle } from "react-icons/ai";
import {
  BsArrowRight,
  BsTools,
  BsFillFuelPumpFill,
  BsArrowDown,
} from "react-icons/bs";
import { FaFileInvoiceDollar, FaMapPin } from "react-icons/fa";
import { MdImportExport, MdOutlineScale } from "react-icons/md";
import { RiPinDistanceFill } from "react-icons/ri";
import { TbContainer } from "react-icons/tb";
import styled from "styled-components";
import apiRequest from "./apiRequest";
import { useStateValue } from "../context/GlobalContextProvider";
const Container = styled(Card)`
  width: 100%;
  background-color: #f1f1f1;
  border-radius: 4px;
  margin-block: 15px;
  .ant-card-body {
    padding: 10px 10px 0px 10px !important;
    padding-top: 35px !important;
  }
  cursor: pointer;
`;
const Txt = styled.p`
  width: 100%;
`;

const TLCard = ({ data, tab }) => {
  const [{}, dispatch] = useStateValue();
  const handleTruckClick = async (id) => {
    const token = await localStorage.getItem("@token");
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "get",
      url: `/truckload/${id} `,
      headers: { Authorization: `Bearer ${token}` },
    });
    if (result?.status === 200 || result?.status === 201) {
      const contact = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "get",
        url: `/customer `,
        headers: { Authorization: `Bearer ${token}` },
      });
      if (contact?.status === 200 || contact?.status === 201) {
        await dispatch({
          type: "SET_CONTACT",
          name: contact.data.data.name,
          email: contact.data.data.email,
          phone: contact.data.data.phone,
        });
      } else {
        return false;
      }
      await dispatch({ type: "SET_TRUCK_DATA", truckData: result.data.data });
      await dispatch({ type: "SET_CURRENT", current: 1 });
    } else {
      return false;
    }
  };
  const handleDrayageClick = async (id) => {
    const token = await localStorage.getItem("@token");
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "get",
      url: `/dray/${id} `,
      headers: { Authorization: `Bearer ${token}` },
    });
    if (result?.status === 200 || result?.status === 201) {
      const contact = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "get",
        url: `/customer `,
        headers: { Authorization: `Bearer ${token}` },
      });
      if (contact?.status === 200 || contact?.status === 201) {
        await dispatch({
          type: "SET_CONTACT",
          name: contact.data.data.name,
          email: contact.data.data.email,
          phone: contact.data.data.phone,
        });
      } else {
        return false;
      }
      await dispatch({
        type: "SET_DRAYAGE_DATA",
        drayageData: result.data.data,
      });
      await dispatch({ type: "SET_CURRENT", current: 1 });
    } else {
      return false;
    }
  };
  return (
    <Badge.Ribbon
      text={
        <Txt style={{ color: "#000" }}>
          <BsFillFuelPumpFill /> ${data?.fsc}
        </Txt>
      }
      color="#e4e835"
    >
      <Container
        onClick={() =>
          tab === "truck"
            ? handleTruckClick(data?.id)
            : handleDrayageClick(data?.id)
        }
      >
        <Row justify="start" align="top">
          <Col span={24}>
            {tab === "truck" ? (
              <Txt style={{ marginBottom: 0 }}>
                <FaMapPin color="#fa4515" /> {data?.from_city_name},{" "}
                {data?.from_state_code}
              </Txt>
            ) : (
              <Txt style={{ marginBottom: 0 }}>
                <FaMapPin color="#fa4515" /> {data?.from_address}
              </Txt>
            )}
          </Col>
        </Row>

        <BsArrowDown style={{ marginBlock: 10 }} />

        <Row justify="space-between" align="top">
          <Col span={24}>
            {tab === "truck" ? (
              <Txt>
                <FaMapPin color="#fa4515" /> {data?.to_city_name},{" "}
                {data?.to_state_code}
              </Txt>
            ) : (
              <Txt>
                <FaMapPin color="#fa4515" /> {data?.to_address}
              </Txt>
            )}
          </Col>
        </Row>
        <Row justify="space-between" align="top">
          <Col span={10}>
            <Txt>
              <RiPinDistanceFill color="#fa4515" /> {data?.distance} mi
            </Txt>

            {tab === "truck" ? (
              <Txt>
                <MdOutlineScale color="#fa4515" /> {data?.volume}
              </Txt>
            ) : (
              <Txt>
                <MdImportExport color="#fa4515" />{" "}
                {data?.trip_type === "I" ? "Import" : "Export"}
              </Txt>
            )}
          </Col>

          <Col span={10} push={0}>
            {tab === "truck" ? (
              <Txt>
                <BsTools color="#fa4515" /> {data?.load_type}
              </Txt>
            ) : (
              <Txt>
                <TbContainer color="#fa4515" /> {data?.fk_chassis.title}
              </Txt>
            )}
            <Txt>
              <AiFillDollarCircle color="#fa4515" /> $
              {tab === "truck" ? data?.total_amount : data?.total_price}
            </Txt>
          </Col>
        </Row>
      </Container>
    </Badge.Ribbon>
  );
};

export default TLCard;
