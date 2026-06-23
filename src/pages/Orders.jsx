import { Card, Empty, List, Spin, Tag } from "antd";
import { useOrdersQuery } from "../store/products-store";
import { getCollectionItems } from "../store/get-collection-items";

export const Orders = () => {
    const { data, isLoading, error } = useOrdersQuery();
    const orders = getCollectionItems(data, ["orders"]);

    if (isLoading) {
        return (
            <div className="loading-block">
                <Spin size="large" />
            </div>
        );
    }

    if (error) {
        const isUnauthorized = error?.response?.status === 401;

        return (
            <div className="error-message">
                {isUnauthorized
                    ? "Пожалуйста, войдите в систему, чтобы посмотреть заказы"
                    : "Ошибка загрузки заказов"}
            </div>
        );
    }

    return (
        <div>
            <h2 className="page-title">Мои заказы</h2>

            {orders.length === 0 ? (
                <Empty description="Заказов пока нет" />
            ) : (
                <List
                    grid={{ gutter: 16, column: 1 }}
                    dataSource={orders}
                    renderItem={(order) => (
                        <List.Item>
                            <Card
                                title={`Заказ ${order._id}`}
                                extra={<Tag color="blue">{order.status}</Tag>}
                            >
                                <p>
                                    Дата:{" "}
                                    {order.createdAt
                                        ? new Date(order.createdAt).toLocaleString()
                                        : "Не указана"}
                                </p>
                                <p>Адрес: {order.deliveryAddress}</p>
                                {order.comment && <p>Комментарий: {order.comment}</p>}

                                <List
                                    size="small"
                                    dataSource={order.items || []}
                                    renderItem={(item) => (
                                        <List.Item>
                                            <span>
                                                {item.name || item.product?.name || item.product} x{" "}
                                                {item.quantity || 1}
                                            </span>
                                            <span>{item.price} сом</span>
                                        </List.Item>
                                    )}
                                />

                                <p className="price-text">Итого: {order.totalPrice} сом</p>
                            </Card>
                        </List.Item>
                    )}
                />
            )}
        </div>
    );
};
