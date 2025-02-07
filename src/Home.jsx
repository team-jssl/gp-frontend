import { Link } from "react-router-dom";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisV } from "@fortawesome/free-solid-svg-icons";

import "bootstrap/dist/css/bootstrap.min.css";

import { HiOutlineDotsVertical } from "react-icons/hi";
import { IoPersonCircleOutline } from "react-icons/io5";
import { HiOutlinePlus } from "react-icons/hi";
import { LuSend } from "react-icons/lu";

import {
  Container,
  Navbar,
  Row,
  Col,
  Button,
  Form,
  InputGroup,
  Card,
} from "react-bootstrap";
import { useState } from "react";

import Kebab from './components/Kebab.jsx'

function Home() {

  return (
    <div
      className="App bg-body-tertiary"
      style={{ width: "100vw", height: "100vh" }}
    >
      <div className="heather">
        <Navbar className="bg-body-tertiary">
          <Container className="me-3">
            <div className="ms-auto">
              <IoPersonCircleOutline size={40} />
            </div>
          </Container>
        </Navbar>
      </div>

      <div className="body ">
        <Container fluid="md">
          <Row className="pt-5 pb-5 query ps-5 pe-5">
            <form className="ms-5 me-5 ps-5 pe-5">
              <div className="mt-5 mb-5 shadow-sm input-group">
                <input
                  className="form-control focus-ring focus-ring-light"
                  type="text"
                  id="query"
                  placeholder="탐색할 키워드 혹은 질문을 입력하세요."
                />
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  id="button-addon2"
                >
                  <LuSend size={20} />
                </button>
              </div>
            </form>
          </Row>

          <Row className="ps-5 pe-5 ">
            <Row className="ps-5 pe-5">
              <h5 className="fw-bold ps-5 pe-5">최근 스레드</h5>
            </Row>
            <Row>
              <Row xs={1} sm={2} md={2} lg={4} className="g-1 ps-5 pe-5">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Col className="ps-5 pe-5" key={idx}>
                    <Card className="shadow-sm" style={{ width: "140%" }}>
                      <div className="ms-auto">
                        <HiOutlineDotsVertical />
                      </div>
                      <Card.Body>
                        <Card.Title className="mt-5 mb-0 text-wrap">
                          스레드{idx + 1}
                        </Card.Title>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Row>
          </Row>

          <Row className="pt-5 pb-5 ps-5 pe-5">
            <Row className="ps-5 pe-5">
              <h5 className="fw-bold ps-5 pe-5 ">
                스페이스{" "}
                <span>
                  <HiOutlinePlus className="pb-1" size={20} />
                </span>
              </h5>
            </Row>
            <Row>
              <Row xs={1} sm={2} md={2} lg={4} className="g-1 ps-5 pe-5">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Col className="ps-5 pe-5" key={idx}>
                    <Card className="shadow-sm" style={{ width: "140%" }}>
                      <div className="ms-auto">
                        <HiOutlineDotsVertical />
                        <Kebab></Kebab>
                      </div>
                      <Card.Body>
                        <Card.Title className="mt-5 mb-0 text-wrap">
                          스페이스{idx + 1}
                        </Card.Title>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Row>
          </Row>
        </Container>
      </div>

      <Kebab></Kebab>


    </div>
  );
}

export default Home;
