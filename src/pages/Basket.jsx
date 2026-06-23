import { DeleteOutlined } from "@ant-design/icons";
import { Button, Card, Col, Empty, Row, Spin, message } from "antd";
import { useBasketQuery, useDeleteFromBasketMutation } from "../store/products-store";
import { getCollectionItems } from "../store/get-collection-items";

export const Basket = () => {
    const { data, isLoading, error } = useBasketQuery();
    const { mutate: deleteFromBasket, isPending } = useDeleteFromBasketMutation();
    const basket = getCollectionItems(data, ["items", "cart", "basket"]);

    const handleDeleteClick = (item) => {
        const product = item.product || item;

        deleteFromBasket(product._id, {
            onSuccess: () => {
                message.success("Товар удален из корзины");
            },
            onError: (error) => {
                if (error?.response?.status === 401) {
                    message.warning("Пожалуйста, войдите в систему или зарегистрируйтесь");
                    return;
                }

                message.error("Не удалось удалить товар из корзины");
            }
        });
    };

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
                    ? "Пожалуйста, войдите в систему, чтобы открыть корзину"
                    : "Ошибка загрузки корзины"}
            </div>
        );
    }

    return (
        <div>
            <h2 className="page-title">Корзина</h2>

            {basket.length === 0 ? (
                <Empty description="Корзина пуста" />
            ) : (
                <Row gutter={[16, 16]}>
                    {basket.map((item) => {
                        const product = item.product || item;

                        return (
                            <Col span={6} key={item._id || product._id}>
                                <Card hoverable title={product.name} className="product-card">
                                    {product.image && (
                                        <div className="image-wrapper">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="product-img"
                                            />
                                        </div>
                                    )}
                                    <p className="product-description-text">{product.description}</p>
                                    <p className="price-text">Цена: {product.price} сом</p>
                                    <Button
                                        danger
                                        icon={<DeleteOutlined />}
                                        loading={isPending}
                                        onClick={() => handleDeleteClick(item)}
                                    >
                                        Удалить
                                    </Button>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            )}
        </div>
    );
};
