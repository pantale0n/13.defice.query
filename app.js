const query = {
    search: 'Вася',
    take: 10
};

function seachQuery (objeactSeach) {
    let searchQueryResult = '';
    let fistElement = '';
    let secondElement = '';
    let startSeachQuery = 'https://example.com/page?';
    
    for (const k in objeactSeach) {
     if (k === 'search') {
        fistElement = `${k}=${objeactSeach[k]}`;
     } else {
        secondElement = `${k}=${objeactSeach[k]}`;
     }
    }
    return searchQueryResult = `${startSeachQuery}${fistElement}&${secondElement}`;
}

let res = seachQuery(query);
console.log(res);