import { Card, Col, Row, Spin } from "antd";
import { useFavoritesQuery } from "../store/products-store";
import { getCollectionItems } from "../store/get-collection-items";

export const Favorites = () => {
    const { data, isLoading, error } = useFavoritesQuery();
    const favorites = getCollectionItems(data, ["products", "favorites"]);

    if (isLoading) {
        return (
            <div className="loading-block">
                <Spin size="large" />
            </div>
        )
    }

    if (error) {
        return <div className="error-message">Ошибка загрузки избранного</div>
    }

    return (
        <div>
            <h2 className="page-title">Избранное</h2>

            <Row gutter={[16, 16]}>
                {favorites.map((item) => {
                    const product = item.product || item;

                    return (
                        <Col span={6} key={item._id}>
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
                            </Card>
                        </Col>
                    )
                })}
            </Row>
        </div>
    )
}
