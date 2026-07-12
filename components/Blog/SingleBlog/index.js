import { Row, Col } from "antd";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
// lottie-web touches `document` on import, which breaks SSR/prerender.
// Load it client-side only.
const Lottie = dynamic(() => import("react-lottie-player"), { ssr: false });
import styled from "styled-components";
import apiRequest from "../../../common/apiRequest";
import Loader from "../../../common/loader.json";
const Container = styled.div`
  background-color: #e4e835;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding-block: 5rem;
  padding-top: 10rem;
  @media screen and (max-width: 450px) {
    padding-inline: 2rem;
  }
  padding-inline: 5rem;
  p {
    font-size: 14pt;
    font-family: "Montserrat", sans-serif;
    font-weight: 400;
    padding-bottom: 2rem;
    &::before a {
      background: green;
    }
  }

  img {
    display: block;
    margin-left: auto;
    margin-right: auto;
    object-fit: contain;
    width: 50%;
    @media screen and (max-width: 500px) {
      width: 100%;
    }
  }
  li {
    font-size: 14pt;
  }
  a {
    color: #fa4415;
    font-weight: bold;
    text-decoration: underline;
    &:hover {
      cursor: pointer;
    }
  }
`;

const Title = styled.h1`
  font-size: 24pt;
  font-family: "Montserrat", sans-serif;
  font-weight: 700;
  text-align: left;
  color: black;
  margin-block: 2rem;
`;
const Description = styled.p`
  font-size: 16pt;
  font-family: "Montserrat", sans-serif;
  font-weight: bold;
  color: #fa4515;
  margin-bottom: 0px;
  padding-bottom: 0px !important;
`;

const CoverPhoto = styled.img`
  position: absolute;
  margin-left: auto;
  margin-right: auto;
  left: 0px;
  right: 0px;
  box-shadow: rgba(17, 12, 46, 0.15) 0px 48px 100px 0px;
  @media screen and (max-width: 739px) {
    top: -180px;
  }
  top: -380px;
  max-width: 930px !important;
  max-height: 450px !important;
  width: 100% !important;
  object-fit: cover !important;
`;
const SingleBlog = () => {
  const router = useRouter();
  const { id } = router.query;
  const [blogData, setBlogData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const result = await apiRequest(process.env.NEXT_PUBLIC_BLOGS, {
        method: "get",
        url: `blog/${id}`,
      });
      if (result?.data?.status === "pass") {
        setBlogData(result?.data?.data);
        setLoading(false);
      } else {
        return false;
      }
      setLoading(false);
    };
    if (id) {
      fetch();
    }
  }, [id]);

  return loading ? (
    <Row justify="center" align="middle">
      <Col>
        <Lottie loop animationData={Loader} play />
      </Col>
    </Row>
  ) : (
    <Container>
      <div
        style={{
          backgroundColor: "#f2f2f2",
          padding: "5rem 2rem",
          width: "100%",
          marginTop: "20rem",
          position: "relative",
        }}
      >
        <CoverPhoto src={blogData?.cover_photo} />
        <Description style={{ fontWeight: "bold", marginTop: "2rem" }}>
          {blogData?.author}
        </Description>
        <Description>{blogData?.category}</Description>
        <Description>{blogData?.created_at}</Description>
        <Title>{blogData?.title}</Title>
        <div dangerouslySetInnerHTML={{ __html: blogData?.body }}></div>
      </div>
    </Container>
  );
};

export default SingleBlog;
