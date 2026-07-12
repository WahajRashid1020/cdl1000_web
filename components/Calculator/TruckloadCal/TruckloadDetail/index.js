import {
  Col,
  Row,
  Button,
  Collapse,
  Select,
  InputNumber,
  DatePicker,
  Divider,
} from "antd";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { FaCircle } from "react-icons/fa";
import { TbWeight } from "react-icons/tb";
import { BiChevronDown, BiChevronUp, BiEditAlt } from "react-icons/bi";
import {
  FiCalendar,
  FiFilePlus,
  FiShoppingCart,
  FiTruck,
} from "react-icons/fi";
import { VscTools } from "react-icons/vsc";
import { Modal, Spin } from "antd";
import { useRouter } from "next/router";
import apiRequest from "../../../../common/apiRequest";
import moment from "moment-timezone";
import PayNowBanner from "../../PayNowBanner";
import { useStateValue } from "../../../../context/GlobalContextProvider";
import CdlAutocomplete from "../../../../common/CdlAutocomplete";
import CDLMap from "../../CDLMap";
import PromoCodeInput from "../../../../common/promoCode";
import {
  MdAddRoad,
  MdOutlineLocationOn,
  MdLocalShipping,
  MdImportExport,
  MdOutlineScale,
} from "react-icons/md";
import SignupEmail from "../../SignupEmail";
const CalButton = styled(Button)`
  background-color: "white";
  border-color: #fa4515;
  color: "orange";
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
`;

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
  margin-left: 0.5rem;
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

const TruckloadDetail = ({ data, pref, setThank, user }) => {
  const router = useRouter();
  const [paynow, setPaynow] = useState(true);
  const [loader, setLoader] = useState(false);
  const [equType, setEquType] = useState(null);
  const [isEdit, setIsEdit] = useState({
    origin: false,
    destination: false,
    volume: false,
    weight: false,
    pickupDate: false,
    deliveryDate: false,
    commodity: false,
    promo: false,
    equipmentType: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [loading, setLoading] = useState(false);

  const [
    {
      originState,
      originCity,
      originAddress,
      originLat,
      originLng,
      originPostal,
      destinationState,
      destinationCity,
      destinationAddress,
      destinationLat,
      destinationLng,
      destinationPostal,
      promoCode,
      promoData,
      volume,
      commodity,
      specialReq,
      weight,
      equipmentType,
      loadType,
      pickupDate,
      deliveryDate,
      pdate,
    },
    dispatch,
  ] = useStateValue();
  const handleEdit = async () => {
    if (originAddress !== destinationAddress) {
      setLoading(true);
      await onFinish();
      setLoading(false);

      setIsEdit({
        ...isEdit,
        commodity: false,
        deliveryDate: false,
        destination: false,
        equipmentType: false,
        origin: false,
        pickupDate: false,
        weight: false,
        volume: false,
      });
    } else {
      Modal.error({
        title: "origin and destionatior are same",
      });
    }
  };
  const onChange = (e) => {
    setPaynow(e.target.value);
  };
  const defaultFun = async () => {
    setIsLoading(true);
    await dispatch({
      type: "SET_TRUCKLOAD",
      volume: data?.volume,
      commodity: [data?.commodity],
      specialReq: "None",
      weight: data?.weight,
      equipmentType: data?.equipment_type,
      loadType: data?.load_type,
      pickupDate: moment(data?.pickup_datetime),
      deliveryDate: moment(data?.dropoff_datetime),
    });
    setInterval(() => setIsLoading(false), 1000);
  };
  useEffect(() => {
    const fetch = async () => {
      setLoader(true);
      const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "get",
        url: `equipment_type`,
      });
      if (result?.status === 200 || result?.status === 201) {
        setEquType(result.data.equipment_type);
        setLoader(false);
      } else {
        return false;
      }
      setLoader(false);
    };
    fetch();
  }, []);
  useEffect(() => {
    defaultFun();
  }, [data]);
  const onFinish = async () => {
    if (
      originState === "AK" ||
      // originState === "DC" ||
      originState === "HI" ||
      destinationState === "AK" ||
      // destinationState === "DC" ||
      destinationState === "HI"
    ) {
      Modal.error({
        title: "Error",
        content: "Please Select another State",
        onOk: () => {
          setSwitchForm("loadInfo");
        },
      });
    } else {
      setIsLoading(true);
      if (originAddress === "" || destinationAddress === "") {
        setIsLoading(false);
        Modal.error({
          title: "Error",
          content: "Please select pickup and dropoff.",
        });
      } else {
        setIsLoading(true);
        const body = {
          fk_promo_code_id: promoCode ? promoData?.id : null,
          from_address: originAddress,
          from_state_code: originState,
          from_city_name: originCity,
          from_address_lat: originLat,
          from_address_long: originLng,
          origin_zip: originPostal ? Number(originPostal) : undefined,
          to_address: destinationAddress,
          to_address_lat: destinationLat,
          to_address_long: destinationLng,
          to_city_name: destinationCity,
          to_state_code: destinationState,
          destination_zip: destinationPostal
            ? Number(destinationPostal)
            : undefined,
          volume: parseFloat(volume),
          name: data?.fk_customer?.name,
          billing_address: "billing address",
          address: data?.fk_customer?.company_address,
          company_name: data?.fk_customer?.company_name,
          email: data?.fk_customer?.email,
          phone: data?.fk_customer?.phone,
          weight: weight,
          pickup_datetime: pickupDate.format("YYYY-MM-DD HH:mm:ss"),
          dropoff_datetime: deliveryDate.format("YYYY-MM-DD HH:mm:ss"),
          load_type: loadType,
          equipment_type: equipmentType,
          commodity: commodity?.toString(),
          special_requirements: specialReq ? specialReq : "",
        };
        const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
          method: "post",
          url: "dryvan",
          data: body,
        });
        if (result.status === 200) {
          dispatch({
            type: "SET_TRUCK_DATA",
            truckData: result?.data?.calculations,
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
          setIsLoading(false);
        } else {
          setIsLoading(false);
          return false;
        }

        setIsLoading(false);
      }
    }
  };
  console.log(promoCode);
  return (
    <>
      <Row style={{ backgroundColor: "white" }} justify="center">
        <Col
          xs={24}
          sm={24}
          md={24}
          lg={24}
          xl={24}
          xxl={24}
          style={{ marginTop: "0rem", border: "0px solid red" }}
        >
          {isLoading ? null : (
            <CDLMap polyline={data?.polyline} calculationData={data} />
          )}

          <Row justify="center" gutter={[20, 10]}>
            <Col xs={24} sm={12} md={11} lg={11} xl={11} xxl={11}>
              <CalButton
                size="small"
                htmlType="submit"
                loading={isLoading}
                style={{ width: "100%", color: "#fa4515" }}
                onClick={async () => (
                  setIsEdit({
                    ...isEdit,
                    origin: true,
                    destination: true,
                    equipmentType: true,
                    volume: true,
                    pickupDate: true,
                    deliveryDate: true,
                    weight: true,
                    commodity: true,
                  }),
                  isEdit.origin ? handleEdit() : ""
                )}
              >
                {!isEdit.origin ? (
                  "EDIT"
                ) : loading ? (
                  <>
                    <Spin /> UPDATE
                  </>
                ) : (
                  "UPDATE"
                )}
              </CalButton>
            </Col>
          </Row>

          <Row justify="center" gutter={[20, 0]}>
            <Col
              xs={24}
              sm={24}
              md={{ span: 8, offset: 4 }}
              lg={{ span: 8, offset: 4 }}
              xl={{ span: 8, offset: 4 }}
              xxl={{ span: 8, offset: 4 }}
            >
              <Heading>
                <MdOutlineLocationOn style={{ marginRight: "0.25rem" }} />
                Origin
                {/* <BiEditAlt
                  style={{
                    cursor: "pointer",
                    marginLeft: "0.25rem",
                  }}
                  onClick={() =>
                    setIsEdit({
                      ...isEdit,
                      origin: isEdit.origin ? false : true,
                    })
                  }
                /> */}
              </Heading>
              {isEdit?.origin ? (
                <CdlAutocomplete
                  placeholder="Origin City, State"
                  cacheKey="truckload"
                  addressType="SET_ORIGIN"
                  types={true}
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
                <Detail
                  style={{
                    borderLeft: "1px solid grey",
                    marginLeft: "1rem",
                    paddingLeft: "0.75rem",
                  }}
                >
                  {data?.from_city_name}, {data?.from_state_code}
                </Detail>
              )}
            </Col>
            <Col xs={24} sm={24} md={8} lg={8} xl={8} xxl={8}>
              <Heading>
                <FiCalendar style={{ marginRight: "0.25rem" }} />
                Pickup Date
                {/* <BiEditAlt
                  style={{
                    cursor: "pointer",
                    marginLeft: "0.25rem",
                  }}
                  onClick={() =>
                    setIsEdit({
                      ...isEdit,
                      pickupDate: isEdit.pickupDate ? false : true,
                    })
                  }
                /> */}
              </Heading>
              {isEdit.pickupDate ? (
                <DatePicker
                  format="MM/DD/YYYY"
                  minuteStep={15}
                  use12Hours={true}
                  placeholder="Pickup Date"
                  allowClear={false}
                  showNow={false}
                  showToday={false}
                  value={pickupDate}
                  disabledDate={(current) => {
                    return moment().add(-1, "days") >= current;
                  }}
                  onChange={(e, dateString) => {
                    dispatch({ type: "SET_PDATE", pdate: e });
                  }}
                  // onBlur={() => {
                  //   setIsEdit({
                  //     ...isEdit,
                  //     pickupDate: false,
                  //   });
                  //   onFinish();
                  // }}
                  onSelect={(e) => {
                    dispatch({ type: "SET_PDATE", pdate: e._d });

                    dispatch({
                      type: "SET_PICKUPDATE",
                      pickupDate: moment(e._d),
                    });
                    dispatch({
                      type: "SET_DELIVERYDATE",
                      deliveryDate: moment(e._d).add(1, "days"),
                    });
                  }}
                  size="large"
                  getPopupContainer={(trigger) => trigger.parentNode}
                  style={{
                    border: "none",
                  }}
                />
              ) : (
                <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                  {moment(data?.pickup_datetime).format("MM-DD-YYYY")}
                </Detail>
              )}
            </Col>
          </Row>
          <Row justify="center" gutter={[20, 0]}>
            <Col
              xs={24}
              sm={24}
              md={{ span: 8, offset: 4 }}
              lg={{ span: 8, offset: 4 }}
              xl={{ span: 8, offset: 4 }}
              xxl={{ span: 8, offset: 4 }}
            >
              <Heading>
                <MdOutlineLocationOn style={{ marginRight: "0.25rem" }} />
                Destination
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
                  cacheKey="truckload"
                  addressType="SET_DESTINATION"
                  types={true}
                  address={data?.to_address}
                  isEdit={isEdit.destination}
                  // onBlur={(e) => {
                  //   console.log(originAddress, destinationAddress);
                  //   if (originAddress !== destinationAddress) {
                  //     onFinish();
                  //     setIsEdit({
                  //       ...isEdit,
                  //       destination: false,
                  //     });
                  //   } else {
                  //     Modal.error({
                  //       title: "origin and destination are same",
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
                <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                  {data?.to_city_name}, {data?.to_state_code}
                </Detail>
              )}
            </Col>
            <Col xs={24} sm={24} md={8} lg={8} xl={8} xxl={8}>
              <Heading>
                <FiCalendar style={{ marginRight: "0.25rem" }} />
                Delivery Date
                {/* <BiEditAlt
                  style={{
                    cursor: "pointer",
                    marginLeft: "0.25rem",
                  }}
                  onClick={() =>
                    setIsEdit({
                      ...isEdit,
                      deliveryDate: isEdit.deliveryDate ? false : true,
                    })
                  }
                /> */}
              </Heading>
              {isEdit.deliveryDate ? (
                <DatePicker
                  format="MM/DD/YYYY"
                  showToday={false}
                  minuteStep={15}
                  showNow={false}
                  allowClear={false}
                  use12Hours={true}
                  value={deliveryDate}
                  disabledDate={(current) => {
                    return moment(pdate).add(1, "days") >= current;
                  }}
                  // onBlur={(e) => {
                  //   setIsEdit({
                  //     ...isEdit,
                  //     deliveryDate: false,
                  //   });
                  //   onFinish();
                  // }}
                  onSelect={(e) => {
                    dispatch({
                      type: "SET_DELIVERYDATE",
                      deliveryDate: moment(e._d),
                    });
                  }}
                  size="large"
                  placeholder="Delivery Date"
                  getPopupContainer={(trigger) => trigger.parentNode}
                  style={{
                    width: "100%",
                    border: "none",
                  }}
                />
              ) : (
                <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                  {moment(data?.dropoff_datetime).format("MM-DD-YYYY")}
                </Detail>
              )}
            </Col>
          </Row>
          <Row justify="center" gutter={[20, 0]}>
            <Col
              xs={24}
              sm={24}
              md={{ span: 8, offset: 4 }}
              lg={{ span: 8, offset: 4 }}
              xl={{ span: 8, offset: 4 }}
              xxl={{ span: 8, offset: 4 }}
            >
              <Heading>
                <VscTools style={{ marginRight: "0.25rem" }} />
                Equipment Type
                {/* <BiEditAlt
                  style={{
                    cursor: "pointer",
                    marginLeft: "0.25rem",
                  }}
                  onClick={() =>
                    setIsEdit({
                      ...isEdit,
                      equipmentType: isEdit.equipmentType ? false : true,
                    })
                  }
                /> */}
              </Heading>
              {isEdit?.equipmentType ? (
                <Select
                  showSearch
                  size="large"
                  getPopupContainer={(trigger) => trigger.parentNode}
                  optionFilterProp="children"
                  placeholder="Equipment Type"
                  filterOption={(input, option) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }
                  style={{
                    width: "80%",
                    border: "none",
                  }}
                  // onBlur={() => {
                  //   setIsEdit({
                  //     ...isEdit,
                  //     equipmentType: false,
                  //   });
                  //   onFinish();
                  // }}
                  loading={loader}
                  value={loadType}
                  onChange={(e) => {
                    dispatch({
                      type: "SET_EQUIPMENT",
                      equipmentType: JSON.parse(e).id,
                    });
                    dispatch({
                      type: "SET_LOADTYPE",
                      loadType: JSON.parse(e).name,
                    });
                  }}
                >
                  {equType?.map((e, i) => (
                    <Select.Option key={i} value={JSON.stringify(e)}>
                      {e.name}
                    </Select.Option>
                  ))}
                </Select>
              ) : (
                <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                  {data?.load_type ?? equipmentType}
                </Detail>
              )}
            </Col>
            <Col xs={24} sm={24} md={8} lg={8} xl={8} xxl={8}>
              <Heading>
                <TbWeight style={{ marginRight: "0.25rem" }} />
                Weight
                {/* <BiEditAlt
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
                /> */}
              </Heading>
              {isEdit?.weight ? (
                <InputNumber
                  style={{ border: "none" }}
                  placeholder={"Weight"}
                  value={weight}
                  // onBlur={() => {
                  //   setIsEdit({
                  //     ...isEdit,
                  //     weight: false,
                  //   });
                  //   onFinish();
                  // }}
                  onChange={(e) =>
                    e > 0 ? dispatch({ type: "SET_WEIGHT", weight: e }) : null
                  }
                />
              ) : (
                <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                  {data?.weight}
                </Detail>
              )}
            </Col>
          </Row>
          <Row justify="center" gutter={[20, 0]}>
            <Col
              xs={24}
              sm={24}
              md={{ span: 8, offset: 4 }}
              lg={{ span: 8, offset: 4 }}
              xl={{ span: 8, offset: 4 }}
              xxl={{ span: 8, offset: 4 }}
            >
              <Heading>
                <FiFilePlus style={{ marginRight: "0.25rem" }} />
                Special Requirements
                {/* <BiEditAlt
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
                /> */}
              </Heading>
              {isEdit?.weight ? (
                <Select
                  showSearch
                  size="large"
                  getPopupContainer={(trigger) => trigger.parentNode}
                  optionFilterProp="children"
                  placeholder="Special Requirement"
                  filterOption={(input, option) =>
                    option.children
                      .toLowerCase()
                      .indexOf(input.toLowerCase()) >= 0
                  }
                  style={{
                    width: "80%",
                    border: "none",
                  }}
                  // onBlur={() => {
                  //   setIsEdit({
                  //     ...isEdit,
                  //     weight: false,
                  //   });
                  //   onFinish();
                  // }}
                  value={specialReq}
                  onChange={(e) =>
                    dispatch({ type: "SET_SPECIALREQ", specialReq: e })
                  }
                >
                  {["None", "Overweight", "Hazmat", "Expedited"]?.map(
                    (e, i) => (
                      <Select.Option key={i} value={e}>
                        {e}
                      </Select.Option>
                    )
                  )}
                </Select>
              ) : (
                <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                  {data?.special_requirements
                    ? data?.special_requirements
                    : specialReq}
                </Detail>
              )}
            </Col>
            <Col xs={24} sm={24} md={8} lg={8} xl={8} xxl={8}>
              <Heading>
                <MdOutlineScale style={{ marginRight: "0.25rem" }} />
                Volume
                {/* <BiEditAlt
                  style={{
                    cursor: "pointer",
                    marginLeft: "0.25rem",
                  }}
                  onClick={() =>
                    setIsEdit({
                      ...isEdit,
                      volume: isEdit.volume ? false : true,
                    })
                  }
                /> */}
              </Heading>
              {isEdit?.volume ? (
                <InputNumber
                  style={{ border: "none" }}
                  placeholder={"volume"}
                  value={volume}
                  // onBlur={() => {
                  //   setIsEdit({
                  //     ...isEdit,
                  //     volume: false,
                  //   });
                  //   onFinish();
                  // }}
                  onChange={(e) =>
                    e > 0 ? dispatch({ type: "SET_VOLUME", volume: e }) : null
                  }
                />
              ) : (
                <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                  {data?.volume}
                </Detail>
              )}
            </Col>
          </Row>
          <Row justify="center" gutter={[20, 0]}>
            <Col
              xs={24}
              sm={24}
              md={{ span: 8, offset: 4 }}
              lg={{ span: 8, offset: 4 }}
              xl={{ span: 8, offset: 4 }}
              xxl={{ span: 8, offset: 4 }}
            >
              <Heading>
                {" "}
                <MdAddRoad style={{ marginRight: "0.25rem" }} />
                Distance
              </Heading>
              <Detail style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}>
                {data?.distance} mi
              </Detail>
            </Col>
            <Col xs={24} sm={24} md={8} lg={8} xl={8} xxl={8}>
              <Heading>
                <FiTruck style={{ marginRight: "0.25rem" }} />
                Commodities
                {/* <BiEditAlt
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
                /> */}
              </Heading>
              {isEdit.commodity ? (
                <Select
                  showSearch
                  mode="tags"
                  style={{ width: "80%" }}
                  getPopupContainer={(trigger) => trigger.parentNode}
                  optionFilterProp="children"
                  placeholder="Commodities"
                  value={commodity}
                  // onBlur={() => {
                  //   setIsEdit({
                  //     ...isEdit,
                  //     commodity: false,
                  //   });
                  //   onFinish();
                  // }}
                  onChange={(e) =>
                    dispatch({ type: "SET_COMMODITY", commodity: e })
                  }
                />
              ) : (
                data?.commodity.split(",").map((e, i) => (
                  <Detail
                    style={{ marginLeft: "1rem", paddingLeft: "0.75rem" }}
                    key={i}
                  >
                    {e}
                  </Detail>
                ))
              )}
            </Col>
          </Row>
          <PayNowBanner onNetChange={onChange} onPayChange={onChange} />
          <Row justify="center">
            <Col xs={20} sm={20} md={20} lg={20} xl={20} xxl={20}>
              <Row justify="center">
                <Col offset={2} span={12}>
                  <PromoCodeInput id={data?.id} calcType={2} />
                </Col>
              </Row>

              <Row style={{ marginTop: "3rem" }}>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Unit Price Per Load</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing>${data?.price_per_load}</Pricing>
                </Col>
              </Row>
              <Row>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>FSC (Fuel Surcharges) Per Load</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing>${data?.fsc}</Pricing>
                </Col>
              </Row>
              <Row>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>No. of Loads</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing>x {data?.volume}</Pricing>
                </Col>
              </Row>
              <Divider
                style={{
                  backgroundColor: "#c9c9c9",
                  marginInline: "10px",
                  minWidth: "98%",
                  width: "98%",
                }}
              />
              <Row>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <SubHeading>Sub-total Amount</SubHeading>
                </Col>
                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing>${data?.total_amount}</Pricing>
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
                            ? "-$" + promoData?.total_discount
                            : "-$" + data?.pay_now_discount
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
                  <SubHeading>Final Amount </SubHeading>
                </Col>

                <Col xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                  <Pricing style={{ color: "#fa4314", fontWeight: "bold" }}>
                    $
                    {paynow
                      ? promoCode
                        ? promoData?.amount_after_complete_discount
                        : data?.after_discount
                      : !promoCode
                      ? data?.total_amount
                      : promoData?.amount_after_promo_discount}
                  </Pricing>
                </Col>
              </Row>
              <ButtonContWeb>
                {paynow ? (
                  <Row justify="space-between" style={{ marginTop: 10 }}>
                    <Button
                      style={{
                        backgroundColor: "white",
                        color: "#fa4515",
                        fontSize: "14pt",
                        fontFamily: "Montserrat",
                        fontWeight: "400",
                        paddingInline: "3rem",
                        height: "3rem",
                        width: "50%",
                      }}
                      onClick={async () => {
                        setLoader(true);

                        const body = {
                          pref: pref,
                          calculator_id: data?.id,
                          calculator_type: 2,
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
                    </Button>
                    <Button
                      style={{
                        backgroundColor: " #fa4515",
                        color: "white",
                        fontSize: "14pt",
                        fontFamily: "Montserrat",
                        fontWeight: "400",
                        paddingInline: "3rem",
                        height: "3rem",
                        width: "50%",
                      }}
                      onClick={async () => {
                        // removed api
                        dispatch({ type: "SET_CURRENT", current: 2 });
                      }}
                      loading={loader}
                    >
                      PAY
                    </Button>
                  </Row>
                ) : (
                  <Row justify="space-between" style={{ marginTop: 10 }}>
                    <Button
                      style={{
                        backgroundColor: "white",
                        color: "#fa4515",
                        fontSize: "14pt",
                        fontFamily: "Montserrat",
                        fontWeight: "400",
                        paddingInline: "3rem",
                        height: "3rem",
                        width: "50%",
                      }}
                      onClick={async () => {
                        setLoader(true);

                        const body = {
                          pref: pref,
                          calculator_id: data?.id,
                          calculator_type: 2,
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
                    </Button>
                    <Button
                      style={{
                        backgroundColor: " #fa4515",
                        color: "white",
                        fontSize: "14pt",
                        fontFamily: "Montserrat",
                        fontWeight: "400",
                        paddingInline: "3rem",
                        height: "3rem",
                        width: "50%",
                      }}
                      onClick={async () => {
                        setLoader(true);
                        const body = {
                          pref: pref,
                          id: data?.id,
                          calculator_type: 2,
                        };
                        const result = await apiRequest(
                          process.env.NEXT_PUBLIC_CALCULATORS,
                          {
                            method: "post",
                            // updated url
                            url: "pay_later",
                            data: body,
                          }
                        );
                        if (result.status === 200 || result.status === 201) {
                          setLoader(false);

                          Modal.success({
                            content: result?.data?.message,
                            onOk: () => {
                              dispatch({ type: "SET_CURRENT", current: 0 });
                              setThank(true);
                            },
                          });
                        } else {
                          setLoader(false);
                          return false;
                        }
                      }}
                      loading={loader}
                    >
                      Submit
                    </Button>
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

export default TruckloadDetail;
