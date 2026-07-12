import { useState } from "react";
import { Row, Col, Input, Spin, Button } from "antd";
import styled from "styled-components";
import apiRequest from "./apiRequest";
import { useStateValue } from "../context/GlobalContextProvider";
import { FiTag } from "react-icons/fi";
const PromoDes = styled.div`
  font-size: 10pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  text-align: left;
`;
const Heading = styled.div`
  font-size: 12pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 600;
  text-align: left;
  margin-top: 0.75rem;
`;

const PromoCodeInput = ({ id, calcType }) => {
  const [loadPromo, setLoadPromo] = useState(false);
  const [promoCode, setPromoCode] = useState();
  const [{ promoData }, dispatch] = useStateValue();
  const handleVerifyPromo = async () => {
    setLoadPromo(true);

    const body = {
      id: id,
      promo: promoCode,
      calc_type: calcType,
    };

    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "post",
      url: "verify_promo_code",
      data: body,
    });

    if (result.status === 200) {
      await dispatch({
        type: "SET_PROMO",
        promoCode: promoCode,
        promoData: result?.data,
      });
      setLoadPromo(false);
    } else {
      setLoadPromo(false);
      return false;
    }

    setLoadPromo(false);
  };
  const handleClearPromo = async () => {
    setLoadPromo(true);
    const body = {
      calculator_id: id,
      calculator_type: calcType,
    };
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "post",
      url: "remove_promo_code",
      data: body,
    });

    if (result.status === 200) {
      await dispatch({ type: "SET_PROMO", promoCode: null, promoData: null });
      setPromoCode("");

      setLoadPromo(false);
    } else {
      setLoadPromo(false);

      return false;
    }

    setLoadPromo(false);
  };
  return (
    <div>
      <Heading>
        <FiTag style={{ marginRight: "0.25rem" }} />
        Promo Code
      </Heading>

      <Row align="middle" justify="space-between">
        <Col span={18}>
          <Input
            value={promoCode}
            onChange={(e) => {
              setPromoCode(e.target.value);
            }}
            style={{
              borderRadius: 2,
              width: "100%",
              borderColor: "#939393",
              height: 42,
            }}
            size="large"
            placeholder="Promo Code"
            suffix={loadPromo ? <Spin /> : null}
          />
          {promoData ? (
            <>
              <Row
                justify="space-between"
                align="middle"
                style={{marginTop:10}}
              >
                <Col>
                  <PromoDes>{promoData?.code?.description}</PromoDes>
                </Col>
                <Col>
                  <Button
                    size="small"
                    style={{ color: "red", padding: 0 }}
                    type="text"
                    // loading={loadPromo}
                    onClick={handleClearPromo}
                  >
                    Clear
                  </Button>
                </Col>
              </Row>
              {/* <Row justify="space-between">
                <PromoDes>
                 {promoData?.code?.description}
                </PromoDes>
              </Row> */}
            </>
          ) : null}
        </Col>
        <Col>
          {!promoData ? (
            <Button
              size="large"
              // style={{ color: "red" }}
              type="primary"
              // loading={loadPromo}
              onClick={handleVerifyPromo}
            >
              Apply
            </Button>
          ) : null}
        </Col>
      </Row>
    </div>
  );
};

export default PromoCodeInput;
