import { HeartFilled, HeartOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useAddToBasketMutation, useProductsQuery, useToggleFavoriteMutation } from "../store/products-store";
import { Button, Card, Col, Row, Spin, message } from "antd";

export const Home = () => {
    const { data, isLoading, error } = useProductsQuery();
    const { mutate: toggleFavorite, isPending } = useToggleFavoriteMutation();
    const { mutate: addToBasket, isPending: isAddingToBasket } = useAddToBasketMutation();

    const handleFavoriteClick = (item) => {
        toggleFavorite(
            { productId: item._id, isFavorite: item.isFavorite },
            {
                onError: (error) => {
                    if (error?.response?.status === 401) {
                        message.warning("Пожалуйста, войдите в систему или зарегистрируйтесь")
                    }
                }
            }
        )
    }

    const handleAddToBasketClick = (productId) => {
        addToBasket(productId, {
            onSuccess: () => {
                message.success("Товар добавлен в корзину")
            },
            onError: (error) => {
                if (error?.response?.status === 401) {
                    message.warning("Пожалуйста, войдите в систему или зарегистрируйтесь")
                }
            }
        })
    }

    if (isLoading) {
        return (
            <div className="loading-block">
                <Spin size="large" description="Загрузка..." />
            </div>
        )
    }

    if (error) {
        return <div className="error-message">Ошибка загрузки данных</div>
    }

    return (
        <div>
            <h2 className="page-title">Все товары</h2>

            <Row gutter={[16, 16]}>
                {data?.data?.map((item) => (
                    <Col span={6} key={item._id}>
                        <Card
                            hoverable
                            title={item.name}
                            className="product-card"
                            extra={
                                <Button
                                    type="text"
                                    shape="circle"
                                    icon={item.isFavorite ? <HeartFilled /> : <HeartOutlined />}
                                    loading={isPending}
                                    onClick={() => handleFavoriteClick(item)}
                                />
                            }
                        >
                            {item.image && (
                                <div className="image-wrapper">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="product-img"
                                    />
                                </div>
                            )}
                            <p className="product-description-text">{item.description}</p>
                            <p className="price-text">Цена: {item.price} сом</p>
                            <Button
                                type="primary"
                                icon={<ShoppingCartOutlined />}
                                loading={isAddingToBasket}
                                onClick={() => handleAddToBasketClick(item._id)}
                            >
                                В корзину
                            </Button>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    )
}
