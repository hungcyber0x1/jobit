import React, { useEffect, useState, useRef } from "react"; // 💡 Đã thêm useRef
import { Button, Pagination, Popconfirm, Image, Spin, Table } from "antd";
import { Link, useHistory, useRouteMatch } from "react-router-dom";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { removenew, newData, updatenew } from "../Slice/newSlice";

export default function New() {
  const columns = [
    {
      title: "tên tin tức",
      dataIndex: "name",
    },
    {
      title: "ảnh",
      dataIndex: "avatar",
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
  const news = useSelector((state) => state.news.new.data);
  const loading = useSelector((state) => state.news.loading);
  const dispatch = useDispatch();
  const [state, setState] = useState({
    page: localStorage.getItem("pageNew") || 1,
  });
  const { page } = state;
  const history = useHistory();

  // 💡 KHẮC PHỤC: Thêm useRef để dọn dẹp setTimeout
  const timeoutRef = useRef(null);

  const actionResult = async (page) => {
    await dispatch(newData(page));
  };

  useEffect(() => {
    localStorage.setItem("pageNew", page);
    actionResult({ page: page });

    // 💡 KHẮC PHỤC: Hàm cleanup cho useEffect
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [page]);

  const handleStatus = (e, id) => {
    if (e === 1) {
      dispatch(updatenew({ status: 0, id: id }));
    } else {
      dispatch(updatenew({ status: 1, id: id }));
    }
    // 💡 KHẮC PHỤC: Sử dụng timeoutRef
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
    // Link này vẫn sử dụng history.replace để điều hướng (hợp lệ)
    history.replace(`${match.url}/editNew/${id}`);
  };

  const hangdleDelete = (e) => {
    dispatch(removenew(e));
    // 💡 KHẮC PHỤC: Sử dụng timeoutRef
    timeoutRef.current = setTimeout(() => {
      actionResult({ page: page });
      timeoutRef.current = null;
    }, 500);
  };

  return (
    <div id="admin">
      <div className="heading">
        <div className="heading__title">
          <h3>Tin tức</h3>
        </div>
        <div className="heading__hr"></div>
      </div>
      <div className="content">
        <div className="add">
          {/* Link này là Link điều hướng, giữ nguyên */}
          <Link to={`${match.url}/addNew`}>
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
              dataSource={news.rows.map((ok, index) => ({
                key: index + 1,
                name: ok.name,
                avatar: <Image src={ok.avatar} width="200px" />,
                status: (
                  <div className="action">
                    {
                      ok.status === 1 ? (
                        <a
                          onClick={() => {
                            handleStatus(ok.status, ok.id);
                          }}
                          role="button"
                          href="#"
                        >
                          <i className="far fa-thumbs-up "></i>
                        </a> // 💡 KHẮC PHỤC: Dùng <a> có href="#"
                      ) : (
                        <a
                          onClick={() => handleStatus(ok.status, ok.id)}
                          role="button"
                          href="#"
                        >
                          <i className="far fa-thumbs-down "></i>
                        </a>
                      ) // 💡 KHẮC PHỤC: Dùng <a> có href="#"
                    }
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
                      <a role="button" href="#">
                        <i className="far fa-edit mr-4"></i>
                      </a>{" "}
                      {/* 💡 KHẮC PHỤC: Dùng <a> có href="#" */}
                    </Popconfirm>
                    <Popconfirm
                      title="Bạn có muốn xoá？"
                      onConfirm={() => {
                        hangdleDelete(ok.id);
                      }}
                      icon={<QuestionCircleOutlined style={{ color: "red" }} />}
                    >
                      <a role="button" href="#">
                        <i className="far fa-trash-alt"></i>
                      </a>{" "}
                      {/* 💡 KHẮC PHỤC: Dùng <a> có href="#" */}
                    </Popconfirm>
                  </div>
                ),
              }))}
            />
            <Pagination
              defaultCurrent={page}
              onChange={onChangePage}
              total={news.count}
            />
          </div>
        )}
      </div>
    </div>
  );
}
