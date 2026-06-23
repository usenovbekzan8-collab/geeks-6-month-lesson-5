import { DeleteOutlined } from "@ant-design/icons";
import { Button, Card, Col, Empty, Form, Input, Row, Spin, message } from "antd";
import { useNavigate } from "react-router-dom";
import {
    useBasketQuery,
    useCreateOrderMutation,
    useDeleteFromBasketMutation
} from "../store/products-store";
import { getCollectionItems } from "../store/get-collection-items";

export const Basket = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { data, isLoading, error } = useBasketQuery();
    const { mutate: deleteFromBasket, isPending } = useDeleteFromBasketMutation();
    const { mutate: createOrder, isPending: isCreatingOrder } = useCreateOrderMutation();
    const basket = getCollectionItems(data, ["items", "cart", "basket"]);
    const canSubmit = Form.useWatch("deliveryAddress", form)?.trim() && basket.length > 0;
    const totalPrice = basket.reduce((sum, item) => {
        const product = item.product || item;
        return sum + product.price * (item.quantity || 1);
    }, 0);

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

    const handleCreateOrder = (values) => {
        const order = {
            deliveryAddress: values.deliveryAddress,
            comment: values.comment || "",
            items: basket.map((item) => {
                const product = item.product || item;

                return {
                    productId: product._id,
                    name: product.name,
                    price: product.price,
                    quantity: item.quantity || 1
                };
            })
        };

        createOrder(
            { order, cartItems: basket },
            {
                onSuccess: () => {
                    message.success("Заказ успешно оформлен");
                    form.resetFields();
                    navigate("/orders");
                },
                onError: () => {
                    message.error("Не удалось оформить заказ");
                }
            }
        );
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
                <>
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
                                        <p>Количество: {item.quantity || 1}</p>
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

                    <Card className="order-form-card" title="Оформление заказа">
                        <p className="price-text">Итого: {totalPrice} сом</p>
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={handleCreateOrder}
                            validateTrigger={["onBlur", "onChange"]}
                        >
                            <Form.Item
                                label="Адрес доставки"
                                name="deliveryAddress"
                                rules={[
                                    { required: true, message: "Введите адрес доставки" },
                                    { whitespace: true, message: "Введите адрес доставки" }
                                ]}
                            >
                                <Input placeholder="Город, улица, дом, квартира" />
                            </Form.Item>

                            <Form.Item label="Комментарий" name="comment">
                                <Input.TextArea rows={3} placeholder="Комментарий к заказу" />
                            </Form.Item>

                            <Button
                                type="primary"
                                htmlType="submit"
                                loading={isCreatingOrder}
                                disabled={!canSubmit || isCreatingOrder}
                            >
                                {isCreatingOrder ? "Отправка..." : "Оформить заказ"}
                            </Button>
                        </Form>
                    </Card>
                </>
            )}
        </div>
    );
};
