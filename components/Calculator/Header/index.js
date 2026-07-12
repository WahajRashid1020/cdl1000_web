import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Col, Row, Button, Grid } from "antd";
import dynamic from "next/dynamic";
import QuoteHistory from "../QuoteHistory";
import { useStateValue } from "../../../context/GlobalContextProvider";
const TruckloadCal = dynamic(() => import("../TruckloadCal"));
const DrayageCal = dynamic(() => import("../DrayageCal"));
const ContainerWeb = styled.div`
  background-color: white;
`;
const Container = styled.div`
  background-image: url("https://storage.googleapis.com/cdl_website_assets/calculator/calculatorbg.png");
  background-repeat: no-repeat;
  background-size: contain;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding-block: 5rem;
  @media screen and (min-width: 1666px) {
    background-color: #ebe0d0;
  }
  @media screen and (max-width: 797px) {
    background-color: #ebe0d0;
  }
`;
const Box = styled.div`
  /* width: 75%; */
`;
const Title = styled.h1`
  font-size: 38pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: center;
  margin-top: 5rem;
  margin-bottom: 0rem;
  @media screen and (max-width: 797px) {
    margin-top: 2rem;
  }
  @media screen and (max-width: 782px) {
    display: none;
  }
`;
const TitleQuote = styled.p`
  font-size: 24px;
  font-family: "Montserrat";
  font-weight: 700;
  text-align: center;
  margin-bottom: 0rem;
`;
const MobTitle = styled.h1`
  font-size: 38pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: center;
  margin-top: 5rem;
  margin-bottom: 0rem;
  @media screen and (max-width: 797px) {
    margin-top: 2rem;
  }
  @media screen and (min-width: 782px) {
    display: none;
  }
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: center;
`;
const NoteQuote = styled.p`
  font-size: 14px;
  font-family: "Montserrat", sans-serif;
  font-weight: 300;
  text-align: center;
  margin-bottom: 0px;
`;
const TopButtonContainer = styled(Button)`
  width: 100%;
  background-color: transparent;
  border: 0px;
  color: white;
  font-size: 18pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 400;
  padding-inline: 3rem;
  height: 3.5rem;
`;

const RightCol = styled(Col)`
  height: ${(props) =>
    props.buttonState === "truck"
      ? props.current === 1
        ? "190vh"
        : props.current === 2
        ? "111vh"
        : "69vh"
      : props.current === 1
      ? "213vh"
      : props.current === 2
      ? "111vh"
      : "97vh"};

  @media screen and (min-width: 988px) and (max-width: 1400px) {
    height: ${(props) =>
      props.buttonState === "truck"
        ? props.current === 1
          ? "190vh"
          : props.current === 2
          ? "111vh"
          : "78vh"
        : props.current === 1
        ? "213vh"
        : props.current === 2
        ? "111vh"
        : "97vh"};
  }
  @media screen and (min-width: 1865px) and (max-width: 2000px) {
    height: ${(props) =>
      props.buttonState === "truck"
        ? props.current === 1
          ? "158vh"
          : props.current === 2
          ? "94vh"
          : "58vh"
        : props.current === 1
        ? "176vh"
        : props.current === 2
        ? "94vh"
        : "97vh"};
  }
  @media screen and (min-width: 2000px) and (max-width: 2800px) {
    height: ${(props) =>
      props.buttonState === "truck"
        ? props.current === 1
          ? "106vh"
          : props.current === 2
          ? "63vh"
          : "39vh"
        : props.current === 1
        ? "116vh"
        : props.current === 2
        ? "63vh"
        : "55vh"};
  }
`;
const InnerDiv = styled.div`
  height: ${(props) =>
    props.buttonState === "truck"
      ? props.current === 1
        ? "170vh"
        : props.current === 2
        ? "90vh"
        : "50vh"
      : props.current === 1
      ? "200vh"
      : props.current === 2
      ? "90vh"
      : "75vh"};

  @media screen and (min-width: 988px) and (max-width: 1400px) {
    height: ${(props) =>
      props.buttonState === "truck"
        ? props.current === 1
          ? "170vh"
          : props.current === 2
          ? "90vh"
          : "58vh"
        : props.current === 1
        ? "200vh"
        : props.current === 2
        ? "90vh"
        : "75vh"};
  }
  @media screen and (min-width: 1865px) and (max-width: 2000px) {
    height: ${(props) =>
      props.buttonState === "truck"
        ? props.current === 1
          ? "148vh"
          : props.current === 2
          ? "84vh"
          : "48vh"
        : props.current === 1
        ? "166vh"
        : props.current === 2
        ? "84vh"
        : "87vh"};
  }
  @media screen and (min-width: 2000px) and (max-width: 2800px) {
    height: ${(props) =>
      props.buttonState === "truck"
        ? props.current === 1
          ? "96vh"
          : props.current === 2
          ? "53vh"
          : "29vh"
        : props.current === 1
        ? "106vh"
        : props.current === 2
        ? "53vh"
        : "45vh"};
  }
`;
export const Header = () => {
  const screens = Grid.useBreakpoint();
  const [{ current,truckQuoteCount,drayageQuoteCount }, dispatch] = useStateValue();
  const [buttonState, setButtonState] = useState("truck");
  const [user, setUser] = useState(null);
  useEffect(() => {
    const fetchUserSesssion = async () => {
      const result = await localStorage.getItem("@user");
      setUser(JSON.parse(result));
    };
    fetchUserSesssion();
  }, []);
  return (
    <ContainerWeb>
      <Container>
        <Box style={{ width: user !== null ? "75%" : null }}>
          <Row justify="center" align="center">
            <Col xs={23} sm={23} md={24} lg={24} xl={24} xxl={24}>
              <Row justify="center" align="center">
                <Col xs={23} sm={23} md={20} lg={23} xl={22}>
                  <Title>Book your truck in one click.</Title>
                  <MobTitle>Book your truck in one click.</MobTitle>
                </Col>
              </Row>
              <Row justify="center" align="center">
                <Col xs={22} sm={18} md={14} lg={15} xl={15}>
                  <Description>
                    Choose CDL1000 for our low transparent prices, stay for the
                    fast and efficient service.
                  </Description>
                </Col>
              </Row>

              <Row justify="center" align="top" gutter={[0, 10]}>
                {user !== null ? (
                  <RightCol
                    xs={{ span: 24, order: 1 }}
                    sm={{ span: 24, order: 1 }}
                    md={{ span: 24, order: 1 }}
                    lg={{ span: 6 }}
                    xl={{ span: 6 }}
                    xxl={{ span: 6 }}
                    buttonState={buttonState}
                    current={current}
                    style={{
                      backgroundColor: "white",
                      boxShadow:
                        " 0 14px 28px #eedfce, 0 10px 10px rgba(0,0,0,0.22)",
                      marginRight: screens.lg ? 10 : 0,
                      overflowY: "hidden",
                      padding: "10px 0",
                    }}
                  >
                    <TitleQuote>Quote History</TitleQuote>
                    <NoteQuote>
                      The pricing structure is subject to variation depending on
                      the date and time.
                    </NoteQuote>
                    <NoteQuote>
                      Total Records: {buttonState === "truck"?truckQuoteCount:drayageQuoteCount}
                    </NoteQuote>

                    <InnerDiv
                      id="scrollableDivsl"
                      style={{
                        backgroundColor: "white",
                        overflowY: "scroll",
                        padding: "10px 10px",
                        marginTop:10
                      }}
                      buttonState={buttonState}
                      current={current}
                    >
                      <QuoteHistory tab={buttonState} />
                    </InnerDiv>
                  </RightCol>
                ) : null}
                <Col
                  xs={{ span: 24, order: 2 }}
                  sm={{ span: 24, order: 2 }}
                  md={{ span: 24, order: 2 }}
                  lg={user !== null ? 16 : 22}
                  xl={user !== null ? 16 : 22}
                  xxl={user !== null ? 16 : 22}
                  style={{
                    backgroundColor: "white",
                    boxShadow:
                      " 0 14px 28px #eedfce, 0 10px 10px rgba(0,0,0,0.22)",
                    height: "auto",
                  }}
                >
                  <Row>
                    <Col
                      xs={{ span: 0 }}
                      sm={{ span: 0 }}
                      md={12}
                      lg={12}
                      xl={12}
                      xxl={12}
                    >
                      {buttonState === "truck" ? (
                        <TopButtonContainer
                          style={{ color: "black" }}
                          onClick={() => {
                            setButtonState("truck");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Truckload Quoting
                        </TopButtonContainer>
                      ) : (
                        <TopButtonContainer
                          style={{
                            backgroundColor: "#D0D0D0",
                            color: "#707070",
                          }}
                          onClick={() => {
                            setButtonState("truck");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Truckload Quoting
                        </TopButtonContainer>
                      )}
                    </Col>
                    <Col
                      xs={{ span: 0 }}
                      sm={{ span: 0 }}
                      md={12}
                      lg={12}
                      xl={12}
                      xxl={12}
                    >
                      {buttonState == "truck" ? (
                        <TopButtonContainer
                          style={{
                            backgroundColor: "#D0D0D0",
                            color: "#707070",
                          }}
                          onClick={() => {
                            setButtonState("dray");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Drayage Quoting
                        </TopButtonContainer>
                      ) : (
                        <TopButtonContainer
                          style={{ color: "black" }}
                          onClick={() => {
                            setButtonState("dray");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Drayage Quoting
                        </TopButtonContainer>
                      )}
                    </Col>
                    <Col
                      xs={24}
                      sm={24}
                      md={{ span: 0 }}
                      lg={{ span: 0 }}
                      xl={{ span: 0 }}
                      xxl={{ span: 0 }}
                    >
                      {buttonState == "truck" ? (
                        <TopButtonContainer
                          style={{ color: "black" }}
                          onClick={() => {
                            setButtonState("dray");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Drayage Quoting
                        </TopButtonContainer>
                      ) : (
                        <TopButtonContainer
                          style={{
                            backgroundColor: "#D0D0D0",
                            color: "#707070",
                          }}
                          onClick={() => {
                            setButtonState("dray");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Drayage Quoting
                        </TopButtonContainer>
                      )}
                    </Col>
                    <Col
                      xs={24}
                      sm={24}
                      md={{ span: 0 }}
                      lg={{ span: 0 }}
                      xl={{ span: 0 }}
                      xxl={{ span: 0 }}
                    >
                      {buttonState == "truck" ? (
                        <TopButtonContainer
                          style={{
                            backgroundColor: "#D0D0D0",
                            color: "#707070",
                          }}
                          onClick={() => {
                            setButtonState("truck");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Truckload Quoting
                        </TopButtonContainer>
                      ) : (
                        <TopButtonContainer
                          style={{ color: "black" }}
                          onClick={() => {
                            setButtonState("truck");
                            dispatch({ type: "SET_CURRENT", current: 0 });
                          }}
                        >
                          Truckload Quoting
                        </TopButtonContainer>
                      )}
                    </Col>
                  </Row>

                  {buttonState === "truck" ? (
                    <TruckloadCal user={user} />
                  ) : (
                    <DrayageCal user={user} />
                  )}
                </Col>
              </Row>
            </Col>
          </Row>
        </Box>
      </Container>
    </ContainerWeb>
  );
};
