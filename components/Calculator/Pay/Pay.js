import React, { useState } from "react";
import {
  useStripe,
  useElements,
  CardNumberElement,
  CardCvcElement,
  CardExpiryElement,
} from "@stripe/react-stripe-js";
import { useRouter } from "next/router";
import { Input, Modal, Segmented } from "antd";
import { Row, Col, Button } from "antd";
import styled from "styled-components";
import apiRequest from "../../../common/apiRequest";
import { useStateValue } from "../../../context/GlobalContextProvider";
import SignupEmail from "../SignupEmail";
const ButtonContWeb = styled.div`
  margin-top: 1rem;
  padding-bottom: 3rem;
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
const Pay = ({ data, isDryage, pref, setThank, user }) => {
  const router = useRouter();

  const stripe = useStripe();
  const [loader, setLoader] = useState(false);
  const [temp, setTemp] = useState();
  const [tempTwo, setTempTwo] = useState();
  const [tempThree, setTempThree] = useState();
  const [stat, setStat] = useState();
  const [customerInfo, setCustomerInfo] = useState({
    pref: pref,
    name: data?.fk_customer?.name,
    companyName: data?.fk_customer?.company_name,
    companyAddress: data?.fk_customer?.company_address,
  });
  const [{ promoData, promoCode }, dispatch] = useStateValue();
  const elements = useElements();
  const CARD_ELEMENT_OPTIONS = {
    style: {
      base: {
        color: "#32325d",
        marginTop: "20px",
        marginBottom: "20px",
        fontSmoothing: "antialiased",

        fontSize: "16px",
        "::placeholder": {
          color: "#aab7c4",
        },
      },
      invalid: {
        color: "#fa755a",
        iconColor: "#fa755a",
      },
    },
  };

  const handleSubmit = async (event) => {
    if (temp == undefined || tempTwo == undefined || tempThree == undefined) {
      Modal.error({
        content: "Please fill all the fields",
        onOk: () => {},
      });
    } else {
      event.preventDefault();
      setLoader(true);
      if (!stripe || !elements) {
        return;
      }

      const payload = await stripe.createToken(
        elements.getElement(CardNumberElement)
      );
      if (payload?.error?.code != "invalid_number") {
        const postRequest = async () => {
          // added fields because drayage and truckload had different data
          var totalAmount =
            isDryage === false
              ? data?.after_discount
              : data?.after_pay_now_discount;

          const body = {
            name: customerInfo.name,
            company_address: customerInfo.companyAddress,
            company_name: customerInfo.companyName,
            stripe_token: payload.token.id,
            total_amount: promoCode
              ? parseFloat(
                  promoData?.amount_after_complete_discount?.replace(/,/g, "")
                )
              : parseFloat(totalAmount.replace(/,/g, "")),
            calculator_type: isDryage === false ? 2 : 1,
            id: isDryage === false ? data?.id : data?.id,
            pref: pref,
          };
          const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
            method: "post",
            url: "pay_now",
            data: body,
          });
          if (result.status === 200) {
            Modal.success({
              content: result?.data?.message,
              onOk: () => {
                setLoader(false);
                setThank(true);
              },
            });
          } else {
            setLoader(false);
            return false;
          }

          setLoader(false);
        };

        postRequest();
        setLoader(false);
      } else {
        Modal.error({ title: "Invalid Card Details!" });
        setLoader(false);
        return false;
      }
    }
  };
  return (
    <Row justify="center">
      <Col
        xs={22}
        sm={22}
        md={22}
        lg={22}
        xl={22}
        xxl={22}
        style={{ paddingTop: "1rem", backgroundColor: "white" }}
      >
        <Row justify="center" style={{ marginBlock: 20 }}>
          <Segmented
            onChange={(e) => setCustomerInfo({ ...customerInfo, pref: e })}
            value={customerInfo.pref}
            size="large"
            options={[
              { label: "Email", value: 1 },
              { label: "Phone", value: 2 },
            ]}
          />
        </Row>
        <Row
          gutter={[20, 0]}
          justify="space-between"
          style={{ marginBottom: 20 }}
        >
          <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <label>
              <span style={{ color: "red" }}>*</span> Name
            </label>
            <Input
              value={customerInfo.name}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, name: e.target.value })
              }
              style={{
                height: 60,
                border: "1px solid #939393",
              }}
              placeholder="Name"
            />
          </Col>
          <Col xs={24} sm={12} md={12} lg={12} xl={12} xxl={12}>
            <label>
              <span style={{ color: "red" }}>*</span> Company Name
            </label>
            <Input
              status="error"
              value={customerInfo.companyName}
              onChange={(e) =>
                setCustomerInfo({
                  ...customerInfo,
                  companyName: e.target.value,
                })
              }
              style={{
                height: 60,
                border: "1px solid #939393",
              }}
              placeholder="Company Name"
            />
          </Col>
        </Row>
        <label>
          <span style={{ color: "red" }}>*</span> Company Address
        </label>
        <Input
          value={customerInfo.companyAddress}
          onChange={(e) =>
            setCustomerInfo({ ...customerInfo, companyAddress: e.target.value })
          }
          style={{
            height: 60,
            border: "1px solid #939393",
          }}
          placeholder="Company Address"
        />
        <div
          style={{
            padding: "0rem",
            border: "0px solid red",
            marginTop: "1rem",
          }}
        >
          <div
            style={{
              marginBottom: "1rem",
              border: "1px solid #606060",
              paddingTop: "20px",
              paddingBottom: "20px",
              paddingLeft: "10px",
              borderRadius: 2,
            }}
          >
            <CardNumberElement
              style={{ border: "1px solid red" }}
              options={CARD_ELEMENT_OPTIONS}
              onReady={() => {}}
              onChange={(event) => {
                if (event?.error?.code == "invalid_number") {
                  Modal.error({
                    content: event?.error?.message,
                    onOk: () => {},
                  });
                }
                setTemp(event?.complete);
              }}
              onBlur={() => {}}
              onFocus={() => {}}
            />
          </div>
          <div
            style={{
              marginBottom: "1rem",
              border: "1px solid #606060",
              paddingTop: "20px",
              paddingBottom: "20px",
              paddingLeft: "10px",
              borderRadius: 2,
            }}
          >
            <CardExpiryElement
              options={CARD_ELEMENT_OPTIONS}
              onReady={() => {}}
              onChange={(event) => {
                if (event?.error?.code == "invalid_expiry_year_past") {
                  setStat(true);

                  Modal.error({
                    content: event?.error?.message,
                    onOk: () => {},
                  });
                } else {
                  setStat(false);
                  setTempTwo(event.complete);
                }
              }}
              onBlur={() => {}}
              onFocus={() => {}}
            />
          </div>
          <div
            style={{
              marginBottom: "1rem",
              border: "1px solid #606060",
              paddingTop: "20px",
              paddingBottom: "20px",
              paddingLeft: "10px",
              borderRadius: 2,
            }}
          >
            <CardCvcElement
              options={CARD_ELEMENT_OPTIONS}
              onReady={() => {}}
              onChange={(event) => {
                if (event?.error?.code == "incomplete_cvc") {
                  Modal.error({
                    content: event?.error?.message,
                    onOk: () => {},
                  });
                }
                setTempThree(event?.complete);
              }}
              onBlur={() => {}}
              onFocus={() => {}}
            />
          </div>
        </div>
        <div style={{ padding: "0rem" }}>
          <Row>
            <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
              <ButtonContWeb>
                <Row justify="end">
                  <CalButton
                    size="large"
                    type="primary"
                    htmlType="submit"
                    onClick={handleSubmit}
                    loading={loader}
                    disabled={stat}
                  >
                    PAY
                  </CalButton>
                </Row>
                {user === null ? (
                  <SignupEmail />
                ) : (
                  null
                )}
              </ButtonContWeb>
            </Col>
          </Row>
        </div>
      </Col>
    </Row>
  );
};

export default Pay;
