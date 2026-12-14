const query = {
    search: 'Вася',
    take: 10
};

function seachQuery (objeactSeach) {
    let searchQueryResult = '';
    let startSeachQuery = 'https://example.com/page?';
    
    for (const k in objeactSeach) {
        searchQueryResult += k + '=' + objeactSeach[k] + '&';
    }
    return startSeachQuery + searchQueryResult;
}

let res = seachQuery(query);
console.log(res);