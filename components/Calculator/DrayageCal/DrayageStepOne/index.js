import {
  Col,
  Form,
  Row,
  Button,
  Input,
  Tooltip,
  Modal,
  Typography,
  message,
  Segmented,
} from "antd";
import InputMask from "react-input-mask";
import React, { useState, useEffect } from "react";
import { FaMapMarkerAlt, FaHome } from "react-icons/fa";
import { AiFillMail, AiFillPhone } from "react-icons/ai";
import styled from "styled-components";
import apiRequest from "../../../../common/apiRequest";
import CdlAutocomplete from "../../../../common/CdlAutocomplete";
import { useStateValue } from "../../../../context/GlobalContextProvider";
import ContactNow from "../../ContactNow";
import SignupEmail from "../../SignupEmail";
const CalButton = styled(Button)`
  background-color: #fa4515;
  border-color: #fa4515;
  color: white;
  font-size: 14pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3rem;
`;

const DrayageStepOne = ({ user }) => {
  const [form] = Form.useForm();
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
      returnLng, name, phone, email
    },
    dispatch,
  ] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState();
  const [chassisDays, setChassisDays] = useState();
  const [chassis, setChassis] = useState();
  const [defaultValues, setDefaultValues] = useState({
    container: null,
    containerSize: null,
    name: "",
    companyName: "",
    address: "",
  });
  const [tripData, setTripData] = useState("I");
  const [isModal, setIsModal] = useState(false);
  const [flag, setFlag] = useState(true);
  useEffect(() => {
    form.setFieldsValue({
      email:email,
      phone: phone,
    });
  },[email])
  useEffect(() => {
    let chassis_days = 0;
    let chassis_id = 0;
    setFlag(true);
    form.setFieldsValue({
      tripType: "I",
    });
    const fetch = async () => {
      setIsLoading(true);
      const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "get",
        url: `chassis`,
      });
      if (result?.status === 200 || result?.status === 201) {
        for (let i = 0; i < result.data.data.length; i++) {
          const element = result.data.data[i];
          if (element?.is_default === true) {
            setChassis(element.id);
            if (element.title === "Self Owned") {
              setChassisDays(0);
            } else {
              setChassisDays(2);
            }
          }
        }
        setIsLoading(false);
      } else {
        return false;
      }
      setIsLoading(false);
    };
    fetch();
    const fetchTwo = async () => {
      setIsLoading(true);
      const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
        method: "get",
        url: `containers`,
      });
      if (result?.status === 200 || result?.status === 201) {
        for (let i = 0; i < result.data.data.length; i++) {
          const element = result.data.data[i];
          if (element?.is_default === true) {
            handleSelectContainer(element?.id);
          }
        }

        setIsLoading(false);
      } else {
        return false;
      }
      setIsLoading(false);
    };
    fetchTwo();
  }, []);

  const validatePhone = (ph) => {
    const re = /^\(\d{3}\) \d{3} \d{4}$/;
    return re.test(String(ph).toLowerCase());
  };
  const validateEmail = (email) => {
    const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSelectContainer = async (e) => {
    setIsLoading(true);
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "get",
      url: `container_size/${e}`,
    });
    if (result?.status === 200 || result?.status === 201) {
      for (let i = 0; i < result.data.data.length; i++) {
        const element = result.data.data[i];
        if (element?.is_default === true) {
          setDefaultValues({
            ...defaultValues,
            containerSize: element.id,
          });
        }
      }
      setIsLoading(false);
    } else {
      return false;
    }
    setIsLoading(false);
  };

  const onFinish = async (e) => {
    // check condition for trip type
    const body = {
      from_address_lat: tripData === "I" ? originLat : returnLat,
      from_address_long: tripData === "I" ? originLng : returnLng,
      from_state_code: tripData === "I" ? originState : returnState,
      from_address: tripData === "I" ? originAddress : returnAddress,
      to_address_lat: destinationLat,
      to_address_long: destinationLng,
      to_state_code: destinationState,
      to_address: destinationAddress,
      return_address_lat: tripData === "E" ? returnLat : originLat,
      return_address_long: tripData === "E" ? returnLng : originLng,
      return_state_code: tripData === "E" ? returnState : originState,
      return_address: tripData === "E" ? returnAddress : originAddress,
      trip_type: e.tripType,
      unload_type: "Live",
      container_size: defaultValues.containerSize,
      chassis_id: chassis,
      chassis_tag: "RC",
      chassis_days: parseInt(chassisDays),
      company_name: defaultValues.companyName,
      weight: 45000,
      name: defaultValues.name,
      address: defaultValues.address,
      email: e.email,
      phone: e.phone,
      commodities: "FAK",
      hazmat: false,
      hazmat_class: e.hazmatClasses,
      hazmat_sub_class: e.hazmatSubClasses,
    };
    if (tripData === "E") {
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
          if (validatePhone(e.phone)) {
            setIsLoading(true);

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
                dispatch({
                  type: "SET_PROMO",
                  promoCode: null,
                  promoData: null,
                });
                dispatch({ type: "SET_CURRENT", current: 1 });
              } else {
                setIsLoading(false);
                return false;
              }
            } else {
              Modal.error({
                title: "Both Addresses are same",
              });
            }
            setIsLoading(false);
          } else {
            message.error("required fields are missing");
          }
        }
      }
    } else {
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
        if (validatePhone(e.phone)) {
          setIsLoading(true);
          if (originAddress !== destinationAddress) {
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
              dispatch({
                type: "SET_PROMO",
                promoCode: null,
                promoData: null,
              });
              dispatch({ type: "SET_CURRENT", current: 1 });
            } else {
              setIsLoading(false);
              return false;
            }
          } else {
            Modal.error({
              title: "Both Addresses are same",
            });
          }
          setIsLoading(false);
        } else {
          message.error("required fields are missing");
        }
      }
    }
  };
  return (
    <>
      <Row justify="center" style={{ marginTop: "3rem" }}>
        <Col xs={20} sm={20} md={24} lg={24} xl={24} xxl={24}>
          <Form
            onKeyPress={(e) => {
              e.key === "Enter" && e.preventDefault();
            }}
            onSubmit={(e) => {
              e.preventDefault();
            }}
            name="basic"
            onFinish={onFinish}
            onValuesChange={(e, r) => {
              setTripData(r.tripType);
            }}
            layout="vertical"
            requiredMark={true}
            autoComplete="off"
            form={form}
          >
            <Row justify="center" align="middle" gutter={[20, 20]}>
              <Col xs={24} sm={12} md={11} lg={11} xl={11} xxl={11}>
                <Typography.Title level={5} strong>
                  <span style={{ color: "red" }}>*</span> Trip Type
                </Typography.Title>
                <Form.Item
                  name="tripType"
                  rules={[
                    {
                      required: true,
                      message: "Please input Export/Import",
                    },
                  ]}
                >
                  <Segmented
                    size="large"
                    options={[
                      { label: "Export", value: "E" },
                      { label: "Import", value: "I" },
                    ]}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={11} lg={11} xl={11} xxl={11}></Col>
            </Row>
            {tripData === "E" ? null : (
              <Row justify="center" style={{ marginBottom: 20 }}>
                <Col xs={24} sm={24} md={22} lg={22} xl={22} xxl={22}>
                  <Tooltip
                    placement="topLeft"
                    title={tripData === "E" ? "" : "Port / Railyard"}
                  >
                    {tripData === "E" ? (
                      <label>Empty Pickup Location</label>
                    ) : (
                      <label>
                        <span style={{ color: "red" }}>*</span> Container Pickup
                        Location
                      </label>
                    )}
                    <CdlAutocomplete
                      placeholder={
                        tripData === "E"
                          ? "Empty Pickup Location (optional)"
                          : "Container Pickup Location"
                      }
                      addressType="SET_ORIGIN"
                      icon={<FaHome />}
                      cacheKey="drayage"
                    />
                  </Tooltip>
                </Col>
              </Row>
            )}
            <Row justify="center" style={{ marginBottom: 20 }}>
              <Col xs={24} sm={24} md={22} lg={22} xl={22} xxl={22}>
                <Tooltip placement="topLeft" title="Warehouse">
                  <label>
                    <span style={{ color: "red" }}>*</span>{" "}
                    {tripData === "E"
                      ? "Loading Location"
                      : "Unloading Location"}
                  </label>
                  <CdlAutocomplete
                    placeholder={
                      tripData === "E"
                        ? "Loading Location"
                        : "Unloading Location"
                    }
                    addressType="SET_DESTINATION"
                    icon={<FaMapMarkerAlt />}
                    cacheKey="drayage"
                  />
                </Tooltip>
              </Col>
            </Row>

            {/* Third Field  */}
            {tripData === "I" ? null : (
              <Row justify="center" style={{ marginBottom: 20 }}>
                <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                  <Tooltip
                    placement="topLeft"
                    title={tripData === "E" ? "Port / Railyard" : ""}
                  >
                    <label>
                      {tripData === "E" ? (
                        <span style={{ color: "red" }}>*</span>
                      ) : null}{" "}
                      Container Return Location
                    </label>
                    <CdlAutocomplete
                      placeholder={
                        tripData === "E"
                          ? "Container Return Location"
                          : " Container Return Location  (optional)"
                      }
                      addressType="SET_RETURN"
                      icon={<FaMapMarkerAlt />}
                      cacheKey="drayage"
                    />

                    {(returnAddress?.toString() ===
                      destinationAddress?.toString()) ===
                    originAddress?.toString() ? (
                      returnAddress === "" ? null : (
                        <span style={{ color: "red" }}>
                          pickup and dropoff cannot be same
                        </span>
                      )
                    ) : (
                      <span></span>
                    )}
                    {/* </Form.Item> */}
                  </Tooltip>
                </Col>
              </Row>
            )}
            <Row
              style={{
                border: "0px solid #939393",
              }}
              gutter={[20, 0]}
              justify="center"
            >
              <Col xs={{ span: 24 }} sm={12} md={11} lg={11} xl={11} xxl={11}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    {
                      required: true,
                      type: "email",
                      message: "Please input your Email",
                    },
                  ]}
                >
                  <Input
                    onBlur={async (e) => {
                      if (validateEmail(e.target.value)) {
                        setEmail(e.target.value);

                        const body = {
                          email: e.target.value,
                        };
                        const result = await apiRequest(
                          process.env.NEXT_PUBLIC_CALCULATORS,
                          {
                            method: "post",
                            url: "customer",
                            data: body,
                          }
                        );
                        if (result.status === 200) {
                          setPhone(result.data.data.phone);
                          dispatch({
                            type: "SET_CONTACT",
                            name: result.data.data.name,
                            email: e.target.value,
                            phone: result.data.data.phone,
                          });
                          form.setFieldsValue({
                            // updated field from address to company_address
                            phone: result.data.data.phone,
                          });
                          setDefaultValues({
                            ...defaultValues,
                            name: result.data.data.name,
                            address: result.data.data.company_address,
                            companyName: result.data.data.company_name,
                          });
                        } else {
                          form.resetFields(["email"]);
                          form.resetFields(["phone"]);
                        }
                      }
                    }}
                    style={{
                      height: 60,
                      border: "1px solid #939393",
                    }}
                    placeholder="Email"
                    prefix={
                      <AiFillMail style={{ marginRight: 10 }} size={20} />
                    }
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12} md={11} lg={11} xl={11} xxl={11}>
                <Form.Item
                  name="phone"
                  label="Phone Number"
                  rules={[
                    {
                      required: true,
                      message: "Please input your Phone",
                    },
                  ]}
                >
                  <InputMask
                    mask="(999) 999 9999"
                    onChange={(e) => setPhone(e.target.value)}
                    value={Phone}
                    // className="phonemask"
                  >
                    {(inputProps) => (
                      <Input
                        style={{
                          height: 60,
                          border: "1px solid #939393",
                        }}
                        prefix={
                          <AiFillPhone style={{ marginRight: 10 }} size={20} />
                        }
                        {...inputProps}
                        placeholder={"Phone Number"}
                      />
                    )}
                  </InputMask>
                </Form.Item>
              </Col>
            </Row>

            <Row justify="center" gutter={[20, 10]}>
              <Col xs={24} sm={12} md={11} lg={11} xl={11} xxl={11}>
                <CalButton
                  size="large"
                  htmlType="button"
                  loading={isLoading}
                  style={{
                    width: "100%",
                    backgroundColor: "white",
                    color: "#fa4515",
                  }}
                  onClick={() => setIsModal(true)}
                >
                  CONTACT NOW
                </CalButton>
              </Col>
              <Col xs={24} sm={12} md={11} lg={11} xl={11} xxl={11}>
                <CalButton
                  size="large"
                  type="primary"
                  htmlType="submit"
                  loading={isLoading}
                  style={{ width: "100%" }}
                >
                  CALCULATE
                </CalButton>
              </Col>
            </Row>
            {user === null ? (
              <Row
                justify="center"
                style={{ marginBottom: 10 }}
                gutter={[10, 10]}
              >
                <Col span={22}>
                  <SignupEmail />
                </Col>
              </Row>
            ) : (
              <div style={{ marginBottom: "2rem" }}></div>
            )}
          </Form>
        </Col>
      </Row>
      <ContactNow
        setIsModal={setIsModal}
        isModal={isModal}
        calcType={1}
        Phone={phone??Phone}
        Email={email??Email}
        Name={name??defaultValues.name}
      />
    </>
  );
};

export default DrayageStepOne;
