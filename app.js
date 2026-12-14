const query = {
    search: 'Вася',
    take: 10
};

function seachQuery (objeactSeach) {
    let searchQueryResult = '';
  
    let result = '';

    for (const k in objeactSeach) {
        searchQueryResult += k + '=' + objeactSeach[k] + '&';
    }

    if (searchQueryResult.endsWith('&')) {
        result = searchQueryResult.slice(0,-1);
    } else {
        result = searchQueryResult;
    }
    return result;
}

let res = seachQuery(query);
console.log(res);