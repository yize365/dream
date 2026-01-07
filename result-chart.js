document.addEventListener('DOMContentLoaded', function() {
    initTabs();
    initShareButtons();
    initButtons();
    
    initResultPage();
});

function initResultPage() {
    try {
        const resultData = JSON.parse(localStorage.getItem('dreamTestResult'));
        if (!resultData) {
            console.warn('没有找到测试数据，显示默认内容');
            const loadingElements = document.querySelectorAll('.loading-content');
            loadingElements.forEach(element => {
                element.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span>暂无测试数据，请先完成测试</span>';
            });
            return;
        }
        
        initRadarChart(resultData);
        
        initTestInfo(resultData);
        
        const loadingElements = document.querySelectorAll('.loading-content');
        loadingElements.forEach(element => {
            element.style.display = 'none';
        });
        
        console.log('结果页面初始化完成');
    } catch (error) {
        console.error('初始化结果页面时出错:', error);
        const loadingElements = document.querySelectorAll('.loading-content');
        loadingElements.forEach(element => {
            element.innerHTML = '<i class="fas fa-exclamation-triangle"></i><span>加载失败，请刷新页面重试</span>';
        });
    }
}

function initRadarChart(resultData) {
    try {
        const ctx = document.getElementById('radarChart').getContext('2d');
        if (!ctx) {
            console.warn('雷达图容器不存在');
            return;
        }
        
        if (!resultData) return;
        
        const { scores } = resultData;
        const maxScore = 30;
        
        const data = [
            (scores.A / maxScore) * 10,
            (scores.B / maxScore) * 10,
            (scores.C / maxScore) * 10,
            (scores.D / maxScore) * 10
        ];
        
        const mean = data.reduce((a, b) => a + b) / data.length;
        const variance = data.reduce((sq, n) => sq + Math.pow(n - mean, 2), 0) / data.length;
        const stdDev = Math.sqrt(variance);
        const balancePercent = Math.max(0, 100 - (stdDev * 15));
        
        updateBalanceScore(balancePercent);
        
        if (typeof Chart === 'undefined') {
            console.warn('Chart.js未加载，跳过雷达图初始化');
            updateDimensionBars(scores);
            updateDominanceScore(scores);
            return;
        }
        
        const radarChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['自由创造', '逻辑分析', '沟通协调', '艺术感知'],
                datasets: [{
                    label: '你的天赋分布',
                    data: data,
                    backgroundColor: 'rgba(74, 144, 226, 0.2)',
                    borderColor: '#4A90E2',
                    borderWidth: 2,
                    pointBackgroundColor: '#4A90E2',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 10,
                        min: 0,
                        ticks: {
                            stepSize: 2,
                            backdropColor: 'transparent',
                            color: '#666',
                            font: {
                                size: 11
                            }
                        },
                        pointLabels: {
                            font: {
                                size: 14,
                                weight: '600',
                                family: "'Segoe UI', 'Microsoft YaHei', sans-serif"
                            },
                            color: '#2c3e50'
                        },
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 13,
                                family: "'Segoe UI', 'Microsoft YaHei', sans-serif"
                            },
                            color: '#2c3e50'
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#2c3e50',
                        bodyColor: '#2c3e50',
                        borderColor: '#e0e0e0',
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            label: function(context) {
                                const label = context.dataset.label || '';
                                const value = context.raw;
                                const description = getDimensionDescription(context.dataIndex, value);
                                return [
                                    `${label}: ${value.toFixed(1)}/10`,
                                    description
                                ];
                            }
                        }
                    }
                }
            }
        });
        
        updateDimensionBars(scores);
        
        updateDominanceScore(scores);
        
        console.log('雷达图初始化完成');
    } catch (error) {
        console.error('初始化雷达图时出错:', error);
    }
}

function getDimensionDescription(index, score) {
    const descriptions = [
        {
            low: "习惯按部就班，较少尝试新方法",
            medium: "有一定的创新意识，偶尔会尝试新思路",
            high: "思维活跃，经常提出创新想法"
        },
        {
            low: "倾向于凭直觉做决定",
            medium: "能进行基本逻辑分析",
            high: "擅长复杂问题分析和推理"
        },
        {
            low: "偏好独立工作，较少主动沟通",
            medium: "能进行有效沟通，有一定共情能力",
            high: "善于协调不同观点，沟通能力强"
        },
        {
            low: "更关注实用性和功能性",
            medium: "有一定的审美眼光",
            high: "对美有敏锐感知，富有艺术创造力"
        }
    ];
    
    if (score <= 3) return descriptions[index].low;
    if (score <= 7) return descriptions[index].medium;
    return descriptions[index].high;
}

function updateBalanceScore(balancePercent) {
    const percentElement = document.getElementById('balancePercent');
    const progressPath = document.querySelector('.circle-progress.balance');
    
    if (percentElement) {
        percentElement.textContent = `${Math.round(balancePercent)}%`;
    }
    
    if (progressPath) {
        progressPath.setAttribute('stroke-dasharray', `${balancePercent}, 100`);
        
        if (balancePercent >= 70) {
            progressPath.style.stroke = '#50C878';
        } else if (balancePercent >= 40) {
            progressPath.style.stroke = '#FFA500';
        } else {
            progressPath.style.stroke = '#FF6B6B';
        }
    }
}

function updateDimensionBars(scores) {
    const dimensions = document.querySelectorAll('.dimension-item');
    const colors = ['#4A90E2', '#50C878', '#FF6B6B', '#9B59B6'];
    
    dimensions.forEach((dimension, index) => {
        const scoreKey = ['A', 'B', 'C', 'D'][index];
        const value = scores[scoreKey] || 0;
        const percentage = (value / 30) * 100;
        
        const fillBar = dimension.querySelector('.dimension-fill');
        const valueSpan = dimension.querySelector('.dimension-value');
        
        if (fillBar) {
            fillBar.style.width = '0%';
            
            requestAnimationFrame(() => {
                fillBar.style.width = `${percentage}%`;
                fillBar.style.backgroundColor = colors[index];
            });
        }
        
        if (valueSpan) {
            let evaluation = '';
            let evaluationColor = '';
            
            if (value >= 20) {
                evaluation = '突出';
                evaluationColor = '#50C878';
            } else if (value >= 12) {
                evaluation = '明显';
                evaluationColor = '#FFA500';
            } else {
                evaluation = '平均';
                evaluationColor = '#FF6B6B';
            }
            
            valueSpan.innerHTML = `
                <span class="score-number">${value}/30</span>
                <span class="score-evaluation" style="color: ${evaluationColor}; font-size: 0.85rem; margin-left: 8px;">
                    ${evaluation}
                </span>
            `;
        }
    });
}

function updateDominanceScore(scores) {
    const values = Object.values(scores);
    const maxScore = Math.max(...values);
    const dominancePercent = (maxScore / 30) * 100;
    
    const percentElement = document.getElementById('dominancePercent');
    const descriptionElement = document.getElementById('dominanceDescription');
    const progressPath = document.querySelector('.circle-progress');
    
    if (percentElement) {
        percentElement.textContent = `${Math.round(dominancePercent)}%`;
    }
    
    if (descriptionElement) {
        let description = '';
        if (dominancePercent >= 64) {
            description = '你的核心天赋特征非常明显，在团队中容易被识别';
        } else if (dominancePercent >= 37) {
            description = '你的天赋特征较为明显，在适当的环境中能得到发挥';
        } else {
            description = '你的天赋特征有一定显现，需要更多实践和培养';
        }
        descriptionElement.textContent = description;
    }
    
    if (progressPath) {
        progressPath.setAttribute('stroke-dasharray', `${dominancePercent}, 100`);
    }
}

function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

function initShareButtons() {
    const copyLinkBtn = document.getElementById('copyLink');
    
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', function() {
            const resultData = JSON.parse(localStorage.getItem('dreamTestResult'));
            if (!resultData) return;
            
            const { scores, talentType } = resultData;
            
            const talentConfig = {
                A: {
                    title: "自由创造者",
                    suggestion: "多尝试头脑风暴、跨界学习，把天马行空的想法落地成具体计划，你的想象力会成为核心竞争力。"
                },
                B: {
                    title: "逻辑分析者",
                    suggestion: "多做逻辑谜题、参与项目复盘，在解决实际问题中不断强化推理能力，你的理性思维能帮你应对各类挑战。"
                },
                C: {
                    title: "沟通协调者",
                    suggestion: "多参与社交活动、学习沟通技巧，在与人交流中积累经验，你的共情力会让你成为人群中的'粘合剂'。"
                },
                D: {
                    title: "艺术感知者",
                    suggestion: "多参观艺术展、尝试不同的创作形式，保持对生活的感知力，你的创造力会持续迸发新的作品。"
                }
            };
            
            const talentName = talentConfig[talentType].title;
            
            const reportText = `【我的梦境天赋测试结果：
🏆 主要天赋：${talentName}
📊 维度得分：
   自由创造者：${scores.A}/10
   逻辑分析者：${scores.B}/10
   沟通协调者：${scores.C}/10
   艺术感知者：${scores.D}/10
✨ 天赋建议：${talentConfig[talentType].suggestion}
🔗 你也来测试一下吧！】`;
            
            const buttonElement = this;
            const originalText = this.innerHTML;
            
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 复制中...';
            this.style.backgroundColor = '#6A11CB';
            
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(reportText).then(() => {
                    buttonElement.innerHTML = '<i class="fas fa-check"></i> 已复制';
                    buttonElement.style.backgroundColor = '#50C878';
                    
                    setTimeout(() => {
                        buttonElement.innerHTML = originalText;
                        buttonElement.style.backgroundColor = '#6A11CB';
                    }, 2000);
                }).catch(err => {
                    console.error('Clipboard API失败:', err);
                    fallbackCopyTextToClipboard(reportText, buttonElement, originalText);
                });
            } else {
                fallbackCopyTextToClipboard(reportText, buttonElement, originalText);
            }
        });
    }
    
    document.querySelectorAll('.share-btn:not(#copyLink)').forEach(btn => {
        btn.addEventListener('click', function() {
            alert('在实际应用中，这里会连接到相应的社交媒体分享API');
        });
    });
}

function fallbackCopyTextToClipboard(text, buttonElement, originalText) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    textArea.style.width = '2em';
    textArea.style.height = '2em';
    textArea.style.padding = '0';
    textArea.style.border = 'none';
    textArea.style.outline = 'none';
    textArea.style.boxShadow = 'none';
    textArea.style.background = 'transparent';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            buttonElement.innerHTML = '<i class="fas fa-check"></i> 已复制';
            buttonElement.style.backgroundColor = '#50C878';
        } else {
            throw new Error('execCommand失败');
        }
    } catch (err) {
        console.error('回退复制失败:', err);
        buttonElement.innerHTML = '<i class="fas fa-exclamation-triangle"></i> 复制失败';
        buttonElement.style.backgroundColor = '#FF6B6B';
    } finally {
        document.body.removeChild(textArea);
        
        setTimeout(() => {
            buttonElement.innerHTML = originalText;
            buttonElement.style.backgroundColor = '#6A11CB';
        }, 2000);
    }
}

function populateTabContent(talentType) {
    try {
        const talentDetails = talentDetailsConfig[talentType];
        if (!talentDetails) {
            console.warn('天赋类型配置不存在:', talentType);
            return;
        }
        
        const strengthsContainer = document.getElementById('strengths');
        if (strengthsContainer) {
            strengthsContainer.innerHTML = talentDetails.strengths.map((strength, index) => `
                <div class="strength-item">
                    <div class="strength-text">
                        <h4>
                            <span class="strength-icon" style="background-color: ${talentDetails.color};">
                                <i class="${strength.icon}"></i>
                            </span>
                            ${strength.title}
                        </h4>
                        <p>${strength.description}</p>
                    </div>
                </div>
            `).join('');
        }
        
        const manifestationContainer = document.getElementById('manifestation');
        if (manifestationContainer) {
            manifestationContainer.innerHTML = `
                <div class="manifestation-list">
                    ${talentDetails.manifestations.map(item => `
                        <div class="manifestation-item">
                            <div class="check-icon">✓</div>
                            <p>${item}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        const activationContainer = document.getElementById('activation');
        if (activationContainer) {
            activationContainer.innerHTML = `
                <div class="suggestions-grid">
                    ${talentDetails.activationSuggestions.map((suggestion, index) => `
                        <div class="suggestion-card">
                            <div class="suggestion-number">${index + 1}</div>
                            <h4>${suggestion.title}</h4>
                            <p>${suggestion.description}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        const careerContainer = document.getElementById('career');
        if (careerContainer) {
            careerContainer.innerHTML = `
                <div class="career-tiers">
                    <div class="tier">
                        <h4><span class="tier-label">高度匹配</span> 💼</h4>
                        <div class="career-list">
                            ${talentDetails.careerPaths.highlyMatched.map(item => `
                                <div class="career-item">
                                    <div class="career-name">${item.title}</div>
                                    <div class="career-description">- ${item.description}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="tier">
                        <h4><span class="tier-label">良好匹配</span> 👍</h4>
                        <div class="career-list">
                            ${talentDetails.careerPaths.wellMatched.map(item => `
                                <div class="career-item">
                                    <div class="career-name">${item.title}</div>
                                    <div class="career-description">- ${item.description}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    <div class="tier">
                        <h4><span class="tier-label">潜力领域</span> 🔍</h4>
                        <div class="career-list">
                            ${talentDetails.careerPaths.potential.map(item => `
                                <div class="career-item">
                                    <div class="career-name">${item.title}</div>
                                    <div class="career-description">- ${item.description}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }
        
        updateComparisonAnalysis(talentType, talentDetails);
        
        console.log('选项卡内容填充完成');
    } catch (error) {
        console.error('填充选项卡内容时出错:', error);
    }
}

function updateComparisonAnalysis(talentType, talentDetails) {
    const comparisonContainer = document.getElementById('comparisonAnalysis');
    if (!comparisonContainer) return;
    
    let comparisonCards = [];
    
    if (talentType === 'A') {
        comparisonCards = [
            talentDetails.comparison.vsLogic,
            talentDetails.comparison.vsArt,
            talentDetails.comparison.vsCommunication
        ];
    } else if (talentType === 'B') {
        comparisonCards = [
            talentDetails.comparison.vsCreative,
            talentDetails.comparison.vsArt,
            talentDetails.comparison.vsCommunication
        ];
    } else if (talentType === 'C') {
        comparisonCards = [
            talentDetails.comparison.vsCreative,
            talentDetails.comparison.vsLogic,
            talentDetails.comparison.vsArt
        ];
    } else if (talentType === 'D') {
        comparisonCards = [
            talentDetails.comparison.vsCreative,
            talentDetails.comparison.vsLogic,
            talentDetails.comparison.vsCommunication
        ];
    }
    
    comparisonContainer.innerHTML = comparisonCards.map(card => `
        <div class="comparison-card">
            <h4>${card.title}</h4>
            <div class="comparison-item">
                <span class="comparison-label">你的优势</span>
                <p>${card.yourAdvantage}</p>
            </div>
            <div class="comparison-item">
                <span class="comparison-label">可补充学习</span>
                <p>${card.learnFrom}</p>
            </div>
            <div class="comparison-item">
                <span class="comparison-label">合作建议</span>
                <p>${card.collaboration}</p>
            </div>
        </div>
    `).join('');
}

function updateActionPlan(talentType, talentDetails) {
    try {
        const actionPlanContainer = document.querySelector('.action-timeline');
        if (!actionPlanContainer) return;
        
        if (!talentDetails || !talentDetails.actionPlan) {
            actionPlanContainer.innerHTML = '<div class="loading-content">暂无行动计划数据</div>';
            return;
        }
        
        const actionPlan = talentDetails.actionPlan;
        const actionPlanTitle = document.querySelector('.action-plan-section .section-title');
        
        if (actionPlanTitle) {
            actionPlanTitle.innerHTML = '<i class="fas fa-tasks"></i> 30天天赋激活计划';
        }
        
        let timelineHTML = '';
        
        const periods = [
            { key: 'day1to10', display: '第1-10天' },
            { key: 'day11to20', display: '第11-20天' },
            { key: 'day21to30', display: '第21-30天' }
        ];
        
        periods.forEach(({ key, display }) => {
            const details = actionPlan[key];
            if (details && Array.isArray(details.activities)) {
                timelineHTML += `
                    <div class="timeline-item">
                        <div class="timeline-week">${display}</div>
                        <div class="timeline-content" data-type="${talentType}">
                            <h4>${details.title || '成长阶段'}</h4>
                            <ul>
                                ${details.activities.map(activity => `<li>${activity}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `;
            }
        });
        
        if (timelineHTML === '') {
            timelineHTML = '<div class="loading-content">暂无详细行动计划数据</div>';
        }
        
        actionPlanContainer.innerHTML = timelineHTML;
    } catch (error) {
        console.error('更新行动计划时出错:', error);
        const actionPlanContainer = document.querySelector('.action-timeline');
        if (actionPlanContainer) {
            actionPlanContainer.innerHTML = '<div class="loading-content">加载行动计划时出错</div>';
        }
    }
}



function initTestInfo(resultData) {
    try {
        if (!resultData) return;
        
        const talentType = resultData.talentType;
        const talentDetails = talentDetailsConfig[talentType];
        const scores = resultData.scores;
        
        if (!talentDetails) {
            console.warn('天赋类型配置不存在:', talentType);
            return;
        }
        
        const talentTitle = document.getElementById('talentTitle');
        const talentSubtitle = document.getElementById('talentSubtitle');
        if (talentTitle) talentTitle.textContent = talentDetails.title;
        if (talentSubtitle) talentSubtitle.textContent = talentDetails.subtitle;
        
        const talentIcon = document.getElementById('talentIcon');
        if (talentIcon) {
            talentIcon.innerHTML = `<i class="${talentDetails.icon}"></i>`;
            talentIcon.style.backgroundColor = talentDetails.color;
        }
        
        updatePageColors(talentDetails.color);
        
        addScoreExplanation(scores);
        
        populateTabContent(talentType);
        
        if (talentDetails.actionPlan) {
            let hasValidActivities = false;
            for (const key in talentDetails.actionPlan) {
                if (talentDetails.actionPlan[key].activities && Array.isArray(talentDetails.actionPlan[key].activities)) {
                    hasValidActivities = true;
                    break;
                }
            }
            
            if (hasValidActivities) {
                updateActionPlan(talentType, talentDetails);
            }
        }
        
        if (resultData.timestamp) {
            const testDate = new Date(resultData.timestamp);
            const dateStr = testDate.toLocaleDateString('zh-CN');
            
            const testDateElement = document.getElementById('testDate');
            if (testDateElement) testDateElement.textContent = dateStr;
        }
        
        console.log('测试信息初始化完成');
    } catch (error) {
        console.error('初始化测试信息时出错:', error);
    }
}

function updatePageColors(color) {
    const primaryElements = document.querySelectorAll('.section-title i, .strength-icon, .suggestion-number');
    
    primaryElements.forEach(element => {
        if (element.classList.contains('strength-icon')) {
            element.style.backgroundColor = color;
        } else if (element.classList.contains('suggestion-number')) {
            element.style.borderColor = color;
            element.style.color = color;
        }
    });
    
    const progressPath = document.querySelector('.circle-progress');
    if (progressPath) {
        progressPath.style.stroke = color;
    }
}

function initButtons() {
    const restartModal = document.getElementById('restartModal');
    const closeModal = document.getElementById('closeModal');
    const cancelRestart = document.getElementById('cancelRestart');
    const confirmRestart = document.getElementById('confirmRestart');
    const modalOverlay = restartModal.querySelector('.modal-overlay');
    
    function showModal() {
        restartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function hideModal() {
        restartModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    document.getElementById('restartTest').addEventListener('click', showModal);
    
    closeModal.addEventListener('click', hideModal);
    cancelRestart.addEventListener('click', hideModal);
    modalOverlay.addEventListener('click', hideModal);
    
    confirmRestart.addEventListener('click', function() {
        localStorage.removeItem('dreamTestProgress');
        localStorage.removeItem('dreamTestResult');
        window.location.href = 'test.html';
    });
    
    const saveReportBtn = document.getElementById('saveReport');
    if (saveReportBtn) {
        saveReportBtn.addEventListener('click', function() {
            alert('在实际应用中，这里会生成PDF报告或保存到用户账户');
        });
    }
    
    document.getElementById('goHome').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}

function addScoreExplanation(scores) {
    const explanationSection = document.createElement('div');
    explanationSection.className = 'score-explanation';
    explanationSection.innerHTML = `
        <h4><i class="fas fa-calculator"></i> 分数说明</h4>
        <div class="explanation-content">
            <p>本测试共30题，每个题目有4个选项，分别对应4种天赋类型。完成所有题目后，每个天赋类型最高可得30分。</p>
            <div class="score-ranges">
                <div class="range-item">
                    <span class="range-label">21-30分</span>
                    <span class="range-desc">显著优势（70%以上）</span>
                </div>
                <div class="range-item">
                    <span class="range-label">12-20分</span>
                    <span class="range-desc">中等表现（40%-70%）</span>
                </div>
                <div class="range-item">
                    <span class="range-label">0-11分</span>
                    <span class="range-desc">待发展（40%以下）</span>
                </div>
            </div>
            <p class="note"><i class="fas fa-lightbulb"></i> 分数反映相对偏好，不表示能力的绝对水平。测试结果仅供参考。</p>
        </div>
    `;
    
    const resultCard = document.querySelector('.result-card');
    if (resultCard) {
        const detailsSection = resultCard.querySelector('.result-details');
        if (detailsSection) {
            detailsSection.insertBefore(explanationSection, detailsSection.firstChild);
        }
    }
}