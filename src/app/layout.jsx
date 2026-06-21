import { Outlet, Link, useLocation } from "react-router-dom";
import { Layout as AntLayout, Menu } from "antd";

const { Header, Content, Footer } = AntLayout

export const Layout = () => {
  const location = useLocation()

  const menuItems = [
    { key: "/", label: <Link to="/">Главная</Link> },
    { key: "/basket", label: <Link to="/basket">Корзина</Link> },
    { key: "/favorites", label: <Link to="/favorites">Избранное</Link> },
    { key: "/orders", label: <Link to="/orders">Заказы</Link> },
    { key: "/auth", label: <Link to="/auth">Войти</Link> },
  ]

  return (
    <AntLayout className="layout-container">
      <Header>
        <div className="logo">MY SHOP</div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
        />
      </Header>

      <Content className="main-content">
        <Outlet />
      </Content>

      <Footer className="footer">
        Магазин 2026
      </Footer>
    </AntLayout>
  )
}

export default Layout;