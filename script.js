const API_KEY = '35d5c6364cda467b8110eb46186d6364'; // Ваш ключ вставлен
// Запрашиваем матчи на сегодня изо всех доступных лиг
const API_URL = 'api.football-data.org';

async function getMatches() {
    const statusDiv = document.getElementById('status');
    statusDiv.innerHTML = "⚽ Синхронизация с сервером...";

    try {
        const response = await fetch(API_URL, {
            headers: { 'X-Auth-Token': API_KEY }
        });

        if (!response.ok) throw new Error('Превышен лимит запросов или ключ не активен');

        const data = await response.json();
        renderMatches(data.matches);
        statusDiv.innerHTML = Обновлено в ${new Date().toLocaleTimeString()};
    } catch (error) {
        statusDiv.innerHTML = "⚠️ Ошибка: " + error.message;
        console.error(error);
    }
}

function renderMatches(matches) {
    const container = document.getElementById('match-results');
    container.innerHTML = '';

    if (matches.length === 0) {
        container.innerHTML = '<div style="text-align:center">Сегодня матчей пока нет</div>';
        return;
    }

    matches.forEach(match => {
        const isLive = match.status === 'IN_PLAY' || match.status === 'LIVE';
        const homeScore = match.score.fullTime.home ?? 0;
        const awayScore = match.score.fullTime.away ?? 0;

        const html = `
            <div class="match-card">
                <div class="team home-team">${match.homeTeam.shortName || match.homeTeam.name}</div>
                
                <div class="score-area">
                    <span class="score">${homeScore} : ${awayScore}</span>
                    <div class="match-info">
                        ${isLive ? '<span class="live-badge">● LIVE</span>' : match.status}
                    </div>
                </div>

                <div class="team away-team">${match.awayTeam.shortName || match.awayTeam.name}</div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

// Запуск
getMatches();

// Обновление каждые 2 минуты (чтобы не заблокировали за частые запросы на бесплатном тарифе)
setInterval(getMatches, 120000);