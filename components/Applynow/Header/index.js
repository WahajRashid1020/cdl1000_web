import React, { useState ,useEffect,useRef} from "react";
import styled from "styled-components";
import {
  Col,
  Row,
  Button,
  Form,
  Input,
  Card,
  Upload,
  Select,
  message,
} from "antd";


import { useRouter } from "next/router";
import { InboxOutlined } from "@ant-design/icons";
import apiRequest from "../../../common/apiRequest";
const { Dragger } = Upload;
const Container = styled.div`
  background-image: url("/static/calculatorbg.png");
  background-repeat: no-repeat;
  background-size: cover;
  padding-block: 5rem;
`;
const Title = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 35pt;
  font-weight: 700;
  color: black;
  text-align: center;
  margin-bottom: 0px;
`;
const ButtonContWeb = styled.div`
  margin-top: 1rem;
  padding-bottom: 3rem;

  @media screen and (max-width: 574px) {
    display: none;
  }
`;
const ButtonContApp = styled.div`
  padding-bottom: 3rem;
  @media screen and (min-width: 574px) {
    display: none;
  }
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
`;
const AddressBox = styled.p`
  font-family: "Montserrat", sans-serif;
  font-size: 12pt;
  font-weight: 700;
  color: black;
  text-align: center;
`;
const SelectStyled = styled(Select)`
  padding-block: 0.7rem;
  border: 1px solid #939393;
`;
const CardContainer = styled(Card)``;
export const Header = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [pdfFile, setPdfFile] = useState();
 
  const router=useRouter()
  const {key} = router.query
  useEffect(() => {
    form?.setFieldsValue({
     position: router.query.key
    });
   }, [router.query]);

  const onFinish = async (e) => {    
    setLoading(true);
    let body = {
      resume: pdfFile.base64,
      first_name: e.firstName,
      last_name: e.lastName,
      message: e.message,
      position: e.position,
      email: e.email,
    };
    const result = await apiRequest(process.env.NEXT_PUBLIC_BLOGS,{
      method: "post",
      url: "apply-now",
      data: body,
    });
    if (result.status === 200) {
      setMsg(result.data.message);
      form.resetFields();
      router.push('/career')
      setLoading(false);
    } else {
      setLoading(false);
      return false;
    }
    setLoading(false);
  };

  
  const dummyRequest = ({ file, onSuccess }) => {
    setTimeout(() => {
      onSuccess("ok");
    }, 0);
  };

  const handleUpload = (info) => {
    let file = info.file;
    if (file.status === "done" && file.type === "application/pdf") {
      let reader = new FileReader();
      reader.onload = (e) => {
        file.base64 = e.target.result.split(",")[1];
      };
      reader.readAsDataURL(file.originFileObj);
      setPdfFile(file);
    } else if (file.status === "done") {
      message.warn("upload pdf file only");
    }
  };

  return (
    <Container>
      <Row justify="center" align="center">
        <Col xs={22} sm={22} md={14} lg={14} xl={12} xxl={18}>
          <Row justify="center" align="center" style={{ marginTop: "4rem" }}>
            <Col xs={23} sm={23} md={20} lg={23} xl={22}>
              <Title>Apply Now</Title>
            </Col>
          </Row>

          <CardContainer>
            <Row justify="center" align="middle">
              <Col sm={22} xs={22} md={18} lg={22} xl={22} xxl={22}>
                <Form
                  name="basic"
                  form={form}
                  onFinish={onFinish}
                  autoComplete="off"
                >
                  <Row
                    style={{
                      border: "0px solid #939393",
                      marginTop: "1.5rem",
                    }}
                    gutter={[20, 20]}
                    justify="center"
                  >
                    <Col xs={24} sm={12} md={10} lg={10} xl={10} xxl={10}>
                      <Form.Item
                        name="firstName"
                        rules={[
                          {
                            required: true,
                            message: "Please input your First Name",
                          },
                        ]}
                      >
                        <Input
                          style={{
                            height: 65,
                            border: "1px solid #939393",
                            width: "100%",
                          }}
                          placeholder="First Name"
                        />
                      </Form.Item>
                    </Col>
                    <Col
                      xs={{ span: 0 }}
                      sm={12}
                      md={10}
                      lg={10}
                      xl={10}
                      xxl={10}
                    >
                      <Form.Item
                        name="lastName"
                        rules={[
                          {
                            required: true,
                            message: "Please input your Last Name",
                          },
                        ]}
                      >
                        <Input
                          style={{
                            height: 65,
                            border: "1px solid #939393",
                            width: "100%",
                          }}
                          placeholder="Last Name"
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <Form.Item
                        name="email"
                        rules={[
                          {
                            required: true,
                            message: "Please Enter Email",
                          },
                        ]}
                      >
                        <Input
                          style={{
                            height: 65,
                            width: "100%",
                            border: "1px solid #939393",
                          }}
                          placeholder="Email Address"
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <Form.Item
                        name="position"

                        rules={[
                          {
                            required: true,
                            message: "Please Enter Position",
                          },
                        ]}
                      >
                        <SelectStyled
                          
                        // disabled
                          showSearch
                          size="large"
                          optionFilterProp="children"
                         
                         placeholder="Position"
                          style={{
                            width: "100%",
                            border: "1px solid #939393",
                            backgroundColor:'white'
                          }}
                          filterOption={(input, option) =>
                            option.children
                              .toLowerCase()
                              .indexOf(input.toLowerCase()) >= 0
                          }
                          
                        >
                           
                          {[
                            {id:1,name:"Back End Developer"},
                            {id:2,name:"Customer Sales"},
                            {id:3,name:"Front End Developer"},
                            {id:4,name:"Junior Project Manager"},
                            {id:5,name:"Project Manager"},
                            {id:6,name:"Senior Product Manager"},
                            {id:7,name:"Senior Project Manager"},
                            {id:8,name:"Strategic Account Manage"},

                            { id: 9, name: "VP of Product" },
                            {id:10,name:'Carrier Sales Rep (CHI)'},
                            {id:11,name:'Account Managers (CHI)'},
                            {id:12,name:'Fleet Manager (Lyons)'},
                            {id:13,name:'Driver Recruiter (Lyons)'},
                            {id:14,name:'Safety Specialist (Lyons)'},
                            {id:15,name:'Drayage Account Manager (Lyons)'},
                            {id:16,name:'OTR Dispatcher (Lyons)'}
                      
                            
                          ]?.map((item, index) => (
                            <Select.Option key={index} value={item?.name} >
                              {item?.name}
                            </Select.Option>
                          ))}
                        </SelectStyled>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <Form.Item
                        name="message"
                        rules={[
                          {
                            required: true,
                            message: "Please Enter Message",
                          },
                        ]}
                      >
                        <Input.TextArea
                          style={{
                            height: 100,
                            width: "100%",
                            border: "1px solid #939393",
                          }}
                          spellCheck
                          placeholder="Message"
                        />
                      </Form.Item>
                    </Col>
                  </Row>

                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <Form.Item
                        name="img"
                        rules={[
                          {
                            required: true,
                            message: "Please Enter Message",
                          },
                        ]}
                      >
                        <Dragger
                          accept="application/pdf"
                          onChange={handleUpload}
                          onDrop={handleUpload}
                          customRequest={dummyRequest}
                        >
                          <p className="ant-upload-drag-icon">
                            <InboxOutlined />
                          </p>
                          <p className="ant-upload-text">
                            Click or drag file to this area to upload
                          </p>
                        </Dragger>
                      </Form.Item>
                    </Col>
                  </Row>
                  <Row justify="center">
                    <Col xs={24} sm={24} md={20} lg={20} xl={20} xxl={20}>
                      <ButtonContWeb>
                        <Row justify="end">
                          <CalButton
                            size="large"
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                          >
                            SUBMIT
                          </CalButton>
                        </Row>
                      </ButtonContWeb>
                      <ButtonContApp>
                        <Row justify="center">
                          <CalButton
                            size="large"
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                          >
                            SUBMIT
                          </CalButton>
                        </Row>
                      </ButtonContApp>
                    </Col>
                  </Row>
                </Form>
                <AddressBox style={{ color: "green" }}>{msg}</AddressBox>
              </Col>
            </Row>
          </CardContainer>
        </Col>
      </Row>
    </Container>
  );
};
