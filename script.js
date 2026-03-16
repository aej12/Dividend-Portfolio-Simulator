let yieldChart = null;

function calculate() {
    // 입력값 가져오기
    const price = parseFloat(document.getElementById('current-price').value);
    const divPerShare = parseFloat(document.getElementById('div-per-share').value);
    const currentShares = parseFloat(document.getElementById('current-shares').value) || 0;
    const addMoney = parseFloat(document.getElementById('add-investment').value) || 0;

    if (!price || !divPerShare) {
        alert("주가와 배당금을 입력해주세요!");
        return;
    }

    // 로직 계산
    const additionalShares = Math.floor(addMoney / price);
    const totalShares = currentShares + additionalShares;
    const annualDividend = totalShares * divPerShare;
    const monthlyDividend = annualDividend / 12;
    const dividendYield = (divPerShare / price) * 100;

    // 결과 표시
    document.getElementById('result-section').classList.remove('hidden');
    document.getElementById('total-shares').innerText = totalShares.toLocaleString() + "주";
    document.getElementById('annual-div').innerText = Math.floor(annualDividend).toLocaleString() + "원";
    document.getElementById('monthly-div').innerText = "월 " + Math.floor(monthlyDividend).toLocaleString() + "원";

    renderChart(dividendYield);
    
    // 결과로 스크롤 이동
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

function renderChart(yield) {
    const ctx = document.getElementById('yieldChart').getContext('2d');
    
    if (yieldChart) {
        yieldChart.destroy();
    }

    yieldChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['배당 수익률', '기타'],
            datasets: [{
                data: [yield.toFixed(2), (100 - yield).toFixed(2)],
                backgroundColor: ['#ff5f05', '#e2e8f0'],
                borderWidth: 0
            }]
        },
        options: {
            cutout: '80%',
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            }
        }
    });
}
