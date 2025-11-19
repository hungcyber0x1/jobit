import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Layout, Menu, Dropdown, Avatar } from "antd";
import React, { useEffect, useState } from "react";
import {
  Link,
  Route,
  Switch,
  useRouteMatch,
  useHistory,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

// ⭐ ĐÃ SỬA LỖI 1: Thay đổi đường dẫn thành "../Slice/userSlice"
// (userSlice.js là file Slice khả thi nhất cho logic đăng xuất)
import { logout } from "../Slice/userSlice";

import "../../scss/Admin/Nav.scss";
// Import components
import CheckCompany from "../CheckCompany/CheckCompany";
import AddContact from "../Contact/AddContact";
import Contact from "../Contact/Contact";
import AddFormCv from "../FormCV/AddFormCV";
import FormCv from "../FormCV/FormCV";
import Jobs from "../Jobs/Jobs";
import AddNew from "../News/AddNew";
import News from "../News/News";
import Revenue from "../Revenue/Revenue";
import AddSocialNetwork from "../SocialNetwork/addSocialNetwork";
import SocialNetwork from "../SocialNetwork/SocialNetwork";
import AddTag from "../Tag/AddTag";
import Tag from "../Tag/Tag";
import AddTypeWork from "../TypeWork/AddTypeWork";
import TypeWork from "../TypeWork/TypeWork";
import User from "../User/User";

export default function Nav() {
  const match = useRouteMatch();
  const history = useHistory();
  const dispatch = useDispatch();

  const { Header, Sider, Content } = Layout;
  const [state, setState] = useState({
    collapsed: true,
    visible: true,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggle = () => {
    setState({
      ...state,
      collapsed: !state.collapsed,
    });
  };

  // LOGIC ĐĂNG XUẤT (TỪ DROP DOWN)
  const handleLogout = () => {
    dispatch(logout()); // Gọi action Đăng xuất Redux
    // history.replace("/") KHÔNG BAO GIỜ BỊ UNDEFINED, vì đã được bọc trong BrowserRouter
    history.replace("/");
  };

  // Khởi tạo biến để đảm bảo `match.url` luôn có giá trị hợp lệ
  // (nếu Nav được render ngoài Route, match có thể là null, gây ra lỗi prop 'to')
  const baseUrl = match ? match.url : "/admin";

  // CẤU TRÚC DROPDOWN MỚI
  const menuItems = [
    {
      key: "1",
      label: (
        <a onClick={handleLogout} style={{ fontWeight: "bold" }}>
          <i className="fas fa-sign-out-alt mr-2"></i> Đăng xuất
        </a>
      ),
    },
  ];

  // MẢNG CÁC ITEMS DÙNG CHO MENU SIDEBAR (Đã sửa lỗi prop 'to' bằng cách dùng baseUrl)
  const baseMenuItems = [
    {
      key: "1",
      label: <Link to={baseUrl}>Doanh thu</Link>,
      icon: <span className="far fa-newspaper" />,
    },
    {
      key: "4",
      label: <Link to={`${baseUrl}/checkCompany`}>Kiểm tra tài khoản</Link>,
      icon: <span className="fas fa-check" />,
    },
    {
      key: "3",
      label: <Link to={`${baseUrl}/new`}>Tin tức</Link>,
      icon: <span className="far fa-newspaper" />,
    },
    {
      key: "2",
      label: <Link to={`${baseUrl}/tag`}>Tag</Link>,
      icon: <span className="fas fa-tags" />,
    },
    {
      key: "5",
      label: <Link to={`${baseUrl}/typeWork`}>Loại công việc</Link>,
      icon: <span className="fas fa-code-branch" />,
    },
    {
      key: "6",
      label: <Link to={`${baseUrl}/work`}>Công việc</Link>,
      icon: <span className="fas fa-briefcase" />,
    },
    {
      key: "7",
      label: <Link to={`${baseUrl}/formCV`}>Form CV</Link>,
      icon: <span className="fas fa-layer-group" />,
    },
    {
      key: "8",
      label: <Link to={`${baseUrl}/contact`}>Liên hệ</Link>,
      icon: <span className="fas fa-address-book" />,
    },
    {
      key: "10",
      label: <Link to={`${baseUrl}/socialNetwork`}>Mạng xã hội</Link>,
      icon: <span className="fab fa-twitter" />,
    },
    {
      key: "11",
      label: <Link to={`${baseUrl}/users`}>Cấp quyền</Link>,
      icon: <span className="fas fa-user-injured" />,
    },
  ];

  const sidebarMenuItems = baseMenuItems.map((item) => ({
    ...item,
    icon: state.collapsed
      ? item.icon
      : React.cloneElement(item.icon, { className: "mr-2" }),
  }));

  return (
    <div id="nav">
      <Layout>
        <Sider trigger={null} collapsible collapsed={state.collapsed}>
          <div className="logo">
            <Link to="/">
              <p className="text-center w-100">
                {state.collapsed === true ? (
                  <i className="fas fa-user-shield"></i>
                ) : (
                  <strong>Administration</strong>
                )}
              </p>
            </Link>
          </div>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={["1"]}
            items={sidebarMenuItems}
          />
        </Sider>

        <Layout className="site-layout">
          <Header className="site-layout-background" style={{ padding: 0 }}>
            {/* THÊM DIV BỌC VÀ DROPDOWN ĐỂ KHẮC PHỤC LỖI CUỐI CÙNG */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                height: "100%",
              }}
            >
              {/* Nút Toggle Sidebar */}
              {React.createElement(
                state.collapsed ? MenuUnfoldOutlined : MenuFoldOutlined,
                {
                  className: "trigger",
                  onClick: toggle,
                }
              )}

              {/* DROPDOWN MENU ĐÃ THÊM VÀ SỬA LỖI */}
              <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
                <div
                  style={{
                    marginRight: 24,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <Avatar
                    size="default"
                    icon={<UserOutlined />}
                    style={{ marginRight: 8 }}
                  />
                  <span style={{ fontWeight: 600 }}>Admin</span>
                </div>
              </Dropdown>
            </div>
          </Header>
          <Content
            className="site-layout-background h-100vh"
            style={{
              margin: "24px 16px",
              padding: 24,
              minHeight: 280,
            }}
          >
            <Switch>
              <Route exact path={match.path} component={Revenue} />
              <Route exact path={`${match.path}/new`} component={News} />
              <Route exact path={`${match.path}/tag`} component={Tag} />
              <Route
                exact
                path={`${match.path}/socialNetwork`}
                component={SocialNetwork}
              />
              <Route exact path={`${match.path}/contact`} component={Contact} />
              <Route exact path={`${match.path}/formCV`} component={FormCv} />
              <Route exact path={`${match.path}/work`} component={Jobs} />
              <Route exact path={`${match.path}/users`} component={User} />
              <Route
                exact
                path={`${match.path}/typeWork`}
                component={TypeWork}
              />
              <Route
                exact
                path={`${match.path}/checkCompany`}
                component={CheckCompany}
              />

              {/* Nested Routes */}
              <Route
                path={`${match.path}/formCV/addFormCV`}
                component={AddFormCv}
              />
              <Route
                path={`${match.path}/formCV/editFormCV/:id`}
                component={AddFormCv}
              />
              <Route
                path={`${match.path}/socialNetwork/addSocialNetwork`}
                component={AddSocialNetwork}
              />
              <Route
                path={`${match.path}/socialNetwork/editSocialNetwork/:id`}
                component={AddSocialNetwork}
              />
              <Route
                path={`${match.path}/contact/addContact`}
                component={AddContact}
              />
              <Route
                path={`${match.path}/contact/editContact/:id`}
                component={AddContact}
              />
              <Route path={`${match.path}/tag/addTag`} component={AddTag} />
              <Route
                path={`${match.path}/tag/editTag/:id`}
                component={AddTag}
              />
              <Route
                path={`${match.path}/typeWork/addTypeWork`}
                component={AddTypeWork}
              />
              <Route
                path={`${match.path}/typeWork/editTypeWork/:id`}
                component={AddTypeWork}
              />
              <Route
                path={`${match.path}/new/editNew/:id`}
                component={AddNew}
              />
              <Route path={`${match.path}/new/addNew`} component={AddNew} />
            </Switch>
          </Content>
        </Layout>
      </Layout>
    </div>
  );
}
