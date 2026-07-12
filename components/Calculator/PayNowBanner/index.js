import { Col, Radio, Row } from 'antd'
import React from 'react'

const PayNowBanner = ({onNetChange, onPayChange}) => {
  return (
    <Row
    gutter={[20, 0]}
    style={{
      border: "0px solid green",
      // borderRadius: 10,
      backgroundColor: "#e4e835",
      padding: "0.75rem",
      marginLeft: "0.1rem",
      marginBottom: "1rem",
      marginRight: "0.1rem",
      marginTop: "2rem",
    }}
  >
    <Col
      xs={24}
      sm={24}
      md={24}
      lg={24}
      xl={24}
      xxl={24}
      style={{ border: "0px solid red" }}
    >
      <div style={{ textAlign: "center" }}>
        Note: If you are paying the full amount, then there will be a 3%
        discount from the total amount using the pay now option.
      </div>
      <div
        style={{
          border: "0px solid red",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Radio.Group defaultValue={true} size="large">
          <Radio.Button
            value={true}
            style={{ color: "#fa4515", fontWeight: "bold" }}
            onChange={onPayChange}
          >
            PAY NOW
          </Radio.Button>
          <Radio.Button
            value={false}
            style={{ color: "#fa4515", fontWeight: "bold" }}
            onChange={onNetChange}
          >
            NET 30
          </Radio.Button>
        </Radio.Group>
      </div>
    </Col>
  </Row>
  )
}

export default PayNowBanner