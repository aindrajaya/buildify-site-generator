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

export function mapListSuggestions(suggestions = [], take_buildings = 1, take_neigbourhoods = 2, take_cities=2){
  const make_each_category = 2;
  const limit = (take_buildings > make_each_category ? make_each_category: take_buildings)
    + (take_neigbourhoods > make_each_category ? make_each_category: take_neigbourhoods)
    + (take_cities > make_each_category ? make_each_category: take_cities);
  let neighbourhoods = [];
  let cities = [];
  // let buildings = suggestions.slice(0, limit);
  let buildings = suggestions;

  suggestions.forEach((value, index) => {
    if(value?.neighbourhood?.length > 0){
      value?.neighbourhood.forEach((neighbourhood_value) => {
        if(neighbourhoods.indexOf(neighbourhood_value) === -1){
          neighbourhoods.push(neighbourhood_value);
        }
      })
    }

    const region_cityOrDistrict = `${value?.region} ${value?.cityOrDistrict}`;
    if(cities.indexOf(region_cityOrDistrict) === -1){
      cities.push(region_cityOrDistrict);
    }
  });

  console.log({
    "cities": cities,
    "neighbourhoods": neighbourhoods,
  });

  return [
    ...buildings.slice(0, take_buildings),
    ...neighbourhoods.slice(0, take_neigbourhoods),
    ...cities.slice(0, take_cities),
  ];
}