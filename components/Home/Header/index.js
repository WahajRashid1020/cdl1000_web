import React from "react";
import styled from "styled-components";

const ContainerWeb = styled.div`
  @media screen and (max-width: 767px) {
    display: none;
  }
`;
const Container = styled.video`
  object-position: center;
  object-fit: cover;
  width: 100%;
  height: 100vh;
  min-width: 100%;
`;
const ContainerMobile = styled.div`
  @media screen and (min-width: 766px) {
    display: none;
  }
`;
export const Header = () => {
  return (
    <div>
      <ContainerWeb>
        {/* <div
          className="wistia_responsive_padding"
          style={{ padding: "56.25% 0 0 0", position: "relative" }}
        >
          <div
            className="wistia_responsive_wrapper"
            style={{
              height: "100%",
              left: 0,
              position: "absolute",
              top: 0,
              width: "100%",
            }}
          >
            <div
              className="wistia_embed wistia_async_j5xpw4cj2j videoFoam=true"
              style={{ height: "100%", position: "relative", width: "100%" }}
            >
              &nbsp;
            </div>
          </div>
        </div> */}
        <Container
          autoPlay={true}
          muted
          loop
          playsInline
          poster="/static/videoposter.png"
        >
          <source
            src="/static/CDL_Website_Header_Video_1920_1080_Alt_Loop_s1.mp4"
            type="video/mp4"
          />
        </Container>
      </ContainerWeb>
      <ContainerMobile>
        {/* <div
          className="wistia_responsive_padding"
          style={{ padding: "177.71% 0 0 0", position: "relative" }}
        >
          <div
            className="wistia_responsive_wrapper"
            style={{
              height: "100%",
              left: 0,
              position: "absolute",
              top: 0,
              width: "100%",
            }}
          >
            <div
              className="wistia_embed wistia_async_62wbajh8m8 videoFoam=true"
              style={{ height: "100%", position: "relative", width: "100%" }}
            >
              &nbsp;
            </div>
          </div>
        </div> */}
          <Container autoPlay={true} muted loop playsInline>
          <source
            src="/static/CDL_Website_Header_Video_1080_1920_Alt_Loop_s1.mp4"
            type="video/mp4"
          />
        </Container>
      </ContainerMobile>
    </div>
  );
};
