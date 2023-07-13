export function formatToUSD(number) {
  return number.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

export function mapBuildingsForSearchLists(buildings){
  return buildings.map((item) => {
    return{
      "objectID": item.objectId,
      "coverPhoto": {
        "url": item.coverPhoto.url
      },
      "name": item.name,
      "geographicAddress": item.geographicAddress,
      "startPrice": item.startPrice,
      "region": item.region,
      "state": item.state,
    }
  });
}

export function filterQueryToString(filters){
  const urlParams = new URLSearchParams();
  Object.entries(filters).forEach(([key,value]) => {
    if(Array.isArray(value)){
      value.forEach((item) => {
        urlParams.append(`${key}[]`, item);
      });
    } else {
      urlParams.append(key, value);
    }
  });

  return urlParams.toString();
}