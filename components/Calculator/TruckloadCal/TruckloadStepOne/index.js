import { Button, Col, Form, Input, Modal, Row, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { AiFillMail, AiFillPhone } from "react-icons/ai";
import { FaHome, FaMapMarkerAlt } from "react-icons/fa";
import InputMask from "react-input-mask";
import moment from "moment";
import "moment-timezone";
import ContactNow from "../../ContactNow";
import styled from "styled-components";
import apiRequest from "../../../../common/apiRequest";
import CdlAutocomplete from "../../../../common/CdlAutocomplete";
import { useStateValue } from "../../../../context/GlobalContextProvider";
import ContactForm from "../../ContactForm";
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
const Title = styled(Typography.Title)`
  font-family: "Montserrat";
  margin-top: -5px !important;
  text-align: center;
`;
const TruckloadStepOne = ({ user }) => {
  const [form] = Form.useForm();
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
      name,
      email,
      phone,
    },
    dispatch,
  ] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);
  const [Email, setEmail] = useState("");
  const [Phone, setPhone] = useState();
  const [Name, setName] = useState("");
  const [isModal, setIsModal] = useState(false);
  useEffect(() => {
    form.setFieldsValue({
      email: email,
      phone: phone,
    });
  }, [email]);
  useEffect(() => {
    if (originAddress && destinationAddress) {
      dryvanDistance();
    }
  }, [originAddress, destinationAddress]);
  const validatePhone = (ph) => {
    const re = /^\(\d{3}\) \d{3} \d{4}$/;
    return re.test(String(ph).toLowerCase());
  };
  const validateEmail = (email) => {
    const re = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return re.test(String(email).toLowerCase());
  };

  const dryvanDistance = async () => {
    const body = {
      from_address_long: originLng,
      from_address_lat: originLat,
      to_address_lat: destinationLat,
      to_address_long: destinationLng,
      origin_zip: originPostal ? Number(originPostal) : undefined,
      destination_zip: destinationPostal
        ? Number(destinationPostal)
        : undefined,
    };

    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "post",
      url: "dryvan_distance",
      data: body,
    });
    if (result.status === 200) {
      console.log("successful");
    } else if (result.status === 500) {
      Modal.warning({
        title: <Title level={4}>{result.data?.error}</Title>,
        content: (
          <ContactForm
            destroy={Modal}
            Email={Email}
            Phone={Phone}
            calcType={2}
          />
        ),
        maskClosable: () => Modal.destroyAll(),
        okButtonProps: { style: { display: "none" } },
      });
      form.resetFields();
      await dispatch({
        type: "SET_ORIGIN",
        state: undefined,
        city: undefined,
        address: undefined,
        lat: undefined,
        lng: undefined,
        postal: undefined,
      });
      await dispatch({
        type: "SET_DESTINATION",
        state: undefined,
        city: undefined,
        address: undefined,
        lat: undefined,
        lng: undefined,
        postal: undefined,
      });
    }
  };

  const onFinish = async (e) => {
    if (validatePhone(e.phone)) {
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
            volume: parseFloat(10),
            name: e.name,
            billing_address: "billing address",
            address: e.companyAddress,
            company_name: e.companyName,
            email: e.email,
            phone: e.phone,
            weight: parseFloat(45000),
            pickup_datetime:
              moment().format("HH") >= 12
                ? moment().add(1, "days").format("YYYY-MM-DD HH:mm:ss")
                : moment().format("YYYY-MM-DD HH:mm:ss"),
            dropoff_datetime:
              moment().format("HH") >= 12
                ? moment(moment().add(1, "days"))
                    .add(1, "days")
                    .format("YYYY-MM-DD HH:mm:ss")
                : moment().add(1, "days").format("YYYY-MM-DD HH:mm:ss"),
            load_type: "Dry Van",
            equipment_type: 1,
            commodity: "FAK",
          };
          const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
            method: "post",
            url: "dryvan",
            data: body,
          });
          if (result.status === 200) {
            await dispatch({
              type: "SET_TRUCK_DATA",
              truckData: result?.data?.calculations,
            });
            dispatch({ type: "SET_CURRENT", current: 1 });
            setIsLoading(false);
            dispatch({
              type: "SET_PROMO",
              promoCode: null,
              promoData: null,
            });
          } else {
            setIsLoading(false);
            return false;
          }

          setIsLoading(false);
        }
      }
    } else {
      Modal.error({
        title: "Error",
        content: "Invalid Phone Number",
      });
    }
  };
  return (
    <div>
      <Form
        onKeyPress={(e) => {
          e.key === "Enter" && e.preventDefault();
        }}
        onSubmit={(e) => {
          e.preventDefault();
        }}
        name="basic"
        layout="vertical"
        onFinish={onFinish}
        autoComplete="off"
        form={form}
      >
        <Row justify="center" gutter={[20, 0]}>
          <Col xs={{ span: 22 }} sm={12} md={11} lg={11} xl={11} xxl={11}>
            <label>
              <span style={{ color: "red" }}>*</span> Pickup City, State
            </label>

            <Form.Item
              name="origin"
              rules={[
                {
                  required: originAddress || originPostal ? false : true,
                  message: "Please input your Pickup Address",
                },
              ]}
            >
              <CdlAutocomplete
                address={originPostal ? originPostal : originAddress}
                addressType="SET_ORIGIN"
                placeholder="Pickup City, State or Postal"
                icon={<FaHome />}
                cacheKey="truckload"
                types={true}
                isEdit={true}
              />
            </Form.Item>
          </Col>
          <Col xs={{ span: 22 }} sm={12} md={11} lg={11} xl={11} xxl={11}>
            <label>
              <span style={{ color: "red" }}>*</span> Delivery City, State
            </label>
            <Form.Item
              name="destination"
              rules={[
                {
                  required:
                    destinationAddress || destinationPostal ? false : true,
                  message: "Please input your Pickup Address",
                },
              ]}
            >
              <CdlAutocomplete
                address={
                  destinationPostal ? destinationPostal : destinationAddress
                }
                icon={<FaMapMarkerAlt />}
                placeholder="Delivery City, State or Postal"
                addressType="SET_DESTINATION"
                cacheKey="truckload"
                types={true}
                isEdit={true}
              />
            </Form.Item>
            {destinationAddress ? (
              originAddress === destinationAddress ? (
                <span style={{ color: "red", marginBottom: 10 }}>
                  pickup and dropoff cannot be same
                </span>
              ) : null
            ) : null}
          </Col>
        </Row>
        <Row
          style={{
            border: "0px solid #939393",
            marginTop: 10,
          }}
          gutter={[20, 0]}
          justify="center"
        >
          <Col xs={{ span: 22 }} sm={12} md={11} lg={11} xl={11} xxl={11}>
            <Form.Item
              label="Email"
              name="email"
              type="email"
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
                      dispatch({
                        type: "SET_CONTACT",
                        name: result.data.data.name,
                        email: e.target.value,
                        phone: result.data.data.phone,
                      });
                      setPhone(result.data.data.phone);
                      setName(result.data.data.name);
                      form.setFieldsValue({
                        phone: result.data.data.phone,
                      });
                    } else {
                      form.resetFields([
                        "name",
                        "companyAddress",
                        "companyName",
                        "phone",
                      ]);
                    }
                  }
                }}
                style={{
                  height: 60,
                  border: "1px solid #939393",
                }}
                placeholder="Email"
                prefix={<AiFillMail style={{ marginRight: 10 }} size={20} />}
              />
            </Form.Item>
          </Col>
          <Col xs={22} sm={12} md={11} lg={11} xl={11} xxl={11}>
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
          <Col xs={22} sm={12} md={11} lg={11} xl={11} xxl={11}>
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
          <Col xs={22} sm={12} md={11} lg={11} xl={11} xxl={11}>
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
          <Row justify="center" style={{ marginBottom: 10 }} gutter={[10, 10]}>
            <Col span={22}>
              <SignupEmail />
            </Col>
          </Row>
        ) : (
          <div style={{ marginBottom: "2rem" }}></div>
        )}
      </Form>

      <ContactNow
        setIsModal={setIsModal}
        isModal={isModal}
        calcType={2}
        Phone={phone ?? Phone}
        Email={email ?? Email}
        Name={name ?? Name}
      />
    </div>
  );
};

export default TruckloadStepOne;
