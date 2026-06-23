export const getCollectionItems = (response, keys = []) => {
    if (Array.isArray(response)) {
        return response;
    }

    if (Array.isArray(response?.data)) {
        return response.data;
    }

    for (const key of keys) {
        if (Array.isArray(response?.[key])) {
            return response[key];
        }

        if (Array.isArray(response?.data?.[key])) {
            return response.data[key];
        }
    }

    const nestedArray = Object.values(response?.data || {}).find(Array.isArray);

    return nestedArray || [];
};
