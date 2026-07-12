import React, { useEffect, useState } from "react";
import TLCard from "../../../common/TLCard";
import apiRequest from "../../../common/apiRequest";
import { Divider, Empty, Row, Skeleton, Spin } from "antd";
import InfiniteScroll from "react-infinite-scroll-component";
import { useStateValue } from "../../../context/GlobalContextProvider";
let d = 1;
let t = 1;
const QuoteHistory = ({ tab }) => {
  const [truckData, setTruckData] = useState([]);
  const [drayageData, setDrayageData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [{truckQuoteCount,drayageQuoteCount}, dispatch] = useStateValue();
  useEffect(() => {
    if (truckData.length > 0 || drayageData > 0) {
      return false;
    } else {
      setLoader(true);
      handleCustomer();
      fetchTL(1);
      fetchDray(1);
    }
  }, []);
  const handleCustomer = async () => {
    const token = await localStorage.getItem("@token");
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
  };
  const fetchTL = async (page) => {
    const token = await localStorage.getItem("@token");
    // setLoader(true);
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "get",
      url: `/customer/tl/10/${page} `,
      headers: { Authorization: `Bearer ${token}` },
    });
    if (result?.status === 200 || result?.status === 201) {
      if (result.data.data === null) {
        setLoader(false);
      } else {
        setTruckData([...truckData, ...result.data.data]);
        await dispatch({
          type: "SET_TRUCK_QUOTE_COUNT",
          truckQuoteCount: result.data.count,
        });
        setLoader(false);
      }
    } else {
      return false;
    }
    setLoader(false);
  };
  const fetchDray = async (page) => {
    const token = await localStorage.getItem("@token");
    const result = await apiRequest(process.env.NEXT_PUBLIC_CALCULATORS, {
      method: "get",
      url: `/customer/dray/10/${page} `,
      headers: { Authorization: `Bearer ${token}` },
    });
    if (result?.status === 200 || result?.status === 201) {
      if (result.data.data === null) {
        setLoader(false);
      } else {
        setDrayageData([...drayageData, ...result.data.data]);
        await dispatch({
          type: "SET_DRAYAGE_QUOTE_COUNT",
          drayageQuoteCount: result.data.count,
        });
        setLoader(false);
      }
    } else {
      return false;
    }
    setLoader(false);
  };
  return (
    <div>
      {tab === "truck" ? (
        truckData.length === 0 ? (
          loader ? (
            <Row justify="center" align="middle">
              <Spin />
            </Row>
          ) : (
            <Empty description="No data to display at this time" />
          )
        ) : loader ? (
          <Row justify="center" align="middle">
            <Spin />
          </Row>
        ) : (
          <InfiniteScroll
            dataLength={truckData.length * 10}
            next={() => {
              t++;
              fetchTL(t);
            }}
            style={{ overflowX: "hidden" }}
            scrollThreshold={1}
            hasMore={truckQuoteCount === truckData.length ? false : true}
            loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
            endMessage={<Divider plain>It is all, nothing more 🤐</Divider>}
            scrollableTarget="scrollableDivsl"
          >
            {truckData?.map((item, i) => (
              <TLCard key={i} data={item} tab={tab} />
            ))}
          </InfiniteScroll>
        )
      ) : drayageData.length === 0 ? (
        loader ? (
          <Row justify="center" align="middle">
            <Spin />
          </Row>
        ) : (
          <Empty description="No data to display at this time" />
        )
      ) : loader ? (
        <Row justify="center" align="middle">
          <Spin />
        </Row>
      ) : (
        <InfiniteScroll
          dataLength={drayageData.length * 10}
          next={() => {
            d++;
            fetchDray(d);
          }}
          style={{ overflowX: "hidden" }}
          scrollThreshold={1}
          hasMore={drayageQuoteCount === drayageData.length ? false : true}
          loader={<Skeleton avatar paragraph={{ rows: 1 }} active />}
          endMessage={<Divider plain>It is all, nothing more 🤐</Divider>}
          scrollableTarget="scrollableDivsl"
        >
          {drayageData?.map((item, i) => (
            <TLCard key={i} data={item} tab={tab} />
          ))}
        </InfiniteScroll>
      )}
    </div>
  );
};

export default QuoteHistory;
