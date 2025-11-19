import React, { useEffect, useState, useRef } from "react";
import { Button, Pagination, Popconfirm, Spin, Table } from "antd";
import { Link, useHistory, useRouteMatch } from "react-router-dom";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import parse from "html-react-parser";
import {
  removetypeWork,
  typeWorkData,
  updatetypeWork,
} from "../Slice/typeWorkSlice";

export default function TypeWork() {
  const columns = [
    {
      title: "tên loại công việc",
      dataIndex: "name",
    },
    {
      title: "icon",
      dataIndex: "icon",
    },
    {
      title: "Tình trạng",
      dataIndex: "status",
    },
    {
      title: "Action",
      dataIndex: "action",
    },
  ];

  const match = useRouteMatch();
  const typeWork = useSelector((state) => state.typeWorks.typeWork.data);
  const loading = useSelector((state) => state.typeWorks.loading);
  const dispatch = useDispatch();
  const [state, setState] = useState({
    page: localStorage.getItem("pagetypeWork") || 1,
  });
  const { page } = state;
  const history = useHistory();

  const timeoutRef = useRef(null);

  const actionResult = async (page) => {
    await dispatch(typeWorkData(page));
  };

  useEffect(() => {
    localStorage.setItem("pagetypeWork", page);
    actionResult({ page: page });

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [page, dispatch]); // Thêm dispatch vào dependency list

  const handleStatus = (e, id) => {
    if (e === 1) {
      dispatch(updatetypeWork({ status: 0, id: id }));
    } else {
      dispatch(updatetypeWork({ status: 1, id: id }));
    }
    timeoutRef.current = setTimeout(() => {
      actionResult({ page: page });
      timeoutRef.current = null;
    }, 500);
  };

  const onChangePage = (page) => {
    setState({
      page: page,
      pageCurent: page,
    });
  };

  const hangdleEdit = (id) => {
    history.replace(`${match.url}/edittypeWork/${id}`);
  };

  const hangdleDelete = (e) => {
    dispatch(removetypeWork(e));
    timeoutRef.current = setTimeout(() => {
      actionResult({ page: page });
      timeoutRef.current = null;
    }, 500);
  };

  return (
    <div id="admin">
      <div className="heading">
        <div className="heading__title">
          <h3>Loại công việc</h3>
        </div>
        <div className="heading__hr"></div>
      </div>
      <div className="content">
        <div className="add">
          <Link to={`${match.url}/addTypeWork`}>
            {/* Vẫn giữ Link ở đây vì đây là nút điều hướng */}
            <Button variant="outlined" color="secondary">
              <i className="fas fa-plus"></i>&nbsp;&nbsp; Thêm mới
            </Button>
          </Link>
        </div>
        {loading ? (
          <div className="spin">
            <Spin className="mt-5" />
          </div>
        ) : (
          <div>
            <Table
              columns={columns}
              pagination={false}
              dataSource={typeWork.rows.map((ok, index) => ({
                key: index + 1,
                name: ok.name,
                icon: <div className="iconTypeWork">{parse(ok.icon)}</div>,
                status: (
                  <div className="action">
                    {ok.status === 1 ? (
                      // ✅ Đã sửa: Thay thế Link bằng thẻ <a>
                      <a
                        role="button" // Thêm role="button" để cải thiện khả năng truy cập
                        onClick={() => {
                          handleStatus(ok.status, ok.id);
                        }}
                      >
                        <i className="far fa-thumbs-up "></i>
                      </a>
                    ) : (
                      // ✅ Đã sửa: Thay thế Link bằng thẻ <a>
                      <a
                        role="button"
                        onClick={() => handleStatus(ok.status, ok.id)}
                      >
                        <i className="far fa-thumbs-down "></i>
                      </a>
                    )}
                  </div>
                ),
                action: (
                  <div className="action">
                    <Popconfirm
                      title="Bạn có muốn sửa？"
                      onConfirm={() => {
                        hangdleEdit(ok.id);
                      }}
                      icon={
                        <QuestionCircleOutlined style={{ color: "green" }} />
                      }
                    >
                      {/* ✅ Đã sửa: Thay thế Link bằng thẻ <a> */}
                      <a role="button">
                        <i className="far fa-edit mr-4"></i>
                      </a>
                    </Popconfirm>
                    <Popconfirm
                      title="Bạn có muốn xoá？"
                      onConfirm={() => {
                        hangdleDelete(ok.id);
                      }}
                      icon={<QuestionCircleOutlined style={{ color: "red" }} />}
                    >
                      {/* ✅ Đã sửa: Thay thế Link bằng thẻ <a> */}
                      <a role="button">
                        <i className="far fa-trash-alt"></i>
                      </a>
                    </Popconfirm>
                  </div>
                ),
              }))}
            />
            <Pagination
              defaultCurrent={page}
              onChange={onChangePage}
              total={typeWork.count}
            />
          </div>
        )}
      </div>
    </div>
  );
}
