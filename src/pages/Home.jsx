import { useProductsQuery } from "../store/products-store";
import { Card, Col, Row, Spin } from "antd";

export const Home = () => {
    const { data, isLoading, error } = useProductsQuery();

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
                        <Card hoverable title={item.name} className="product-card">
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
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    )
}