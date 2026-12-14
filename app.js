const query = {
    search: 'Вася',
    take: 10
};

function seachQuery (objeactSeach) {
    let searchQueryResult = '';
    let startSeachQuery = 'https://example.com/page?';
    let result = '';

    for (const k in objeactSeach) {
        searchQueryResult += k + '=' + objeactSeach[k] + '&';
    }

    if (searchQueryResult.endsWith('&')) {
        result = searchQueryResult.slice(0,-1);
    } else {
        result = searchQueryResult;
    }
    return startSeachQuery + result;
}

let res = seachQuery(query);
console.log(res);