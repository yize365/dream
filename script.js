document.addEventListener('DOMContentLoaded', function() {
    const CORRECT_CODE_HASH = '488bbc7d';
    
    const inviteCodeInput = document.getElementById('inviteCode');
    const startTestBtn = document.getElementById('startTest');
    const errorMsg = document.getElementById('errorMsg');
    
    if (startTestBtn) {
        startTestBtn.addEventListener('click', function() {
            const enteredCode = inviteCodeInput.value.trim();
            
            if (!enteredCode) {
                showError('请输入邀请码');
                return;
            }
            
            const enteredHash = simpleHash(enteredCode);
            
            if (enteredHash === CORRECT_CODE_HASH) {
                window.location.href = 'test.html';
            } else {
                showError('邀请码错误，请重新输入');
            }
        });
        
        inviteCodeInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                startTestBtn.click();
            }
        });
    }
    
    if (document.querySelector('.test-container')) {
        initializeTest();
    }
    
    if (document.querySelector('.result-container')) {
        displayResult();
    }
});

function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(16).slice(-8);
}

function showError(message) {
    const errorElement = document.getElementById('errorMsg');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
        
        setTimeout(() => {
            errorElement.classList.remove('show');
        }, 3000);
    }
}

const testQuestions = [
    {
        question: "1. 你梦到自己身处一个陌生空间，第一眼注意到的是？",
        options: [
            {text: "悬浮的云朵和能踩上去的彩虹桥", type: "A"},
            {text: "墙上排列的复杂密码和机关按钮", type: "B"},
            {text: "围坐在一起交谈的陌生精灵/人类", type: "C"},
            {text: "铺满画布和颜料的艺术工作室", type: "D"}
        ]
    },
    {
        question: "2. 梦中遇到阻碍前行的墙，你会怎么做？",
        options: [
            {text: "直接腾空飞起，从墙顶越过", type: "A"},
            {text: "观察墙面纹路，找到隐藏的开关打开通道", type: "B"},
            {text: "和墙对面的人对话，寻求合作翻越的方法", type: "C"},
            {text: "用颜料在墙上作画，画完后墙自动消失", type: "D"}
        ]
    },
    {
        question: "3. 你梦到收到一份神秘礼物，打开后是？",
        options: [
            {text: "一对能带你飞向任意地方的翅膀", type: "A"},
            {text: "一本写满解谜思路的逻辑手册", type: "B"},
            {text: "一个能听懂所有生物语言的翻译器", type: "C"},
            {text: "一支能画出活物的魔法画笔", type: "D"}
        ]
    },
    {
        question: "4. 梦中参加一场比赛，你选择的项目是？",
        options: [
            {text: "自由飞行竞速，比谁能最先抵达云端", type: "A"},
            {text: "密室逃脱大赛，比拼解谜速度和逻辑", type: "B"},
            {text: "团队辩论比赛，靠表达说服评委", type: "C"},
            {text: "创意绘画比赛，用作品传递想法", type: "D"}
        ]
    },
    {
        question: "5. 你梦到自己进入一个魔法世界，想学习的第一个魔法是？",
        options: [
            {text: "操控风的方向，让自己随时能起飞", type: "A"},
            {text: "分析万物的运行规律，预判未来走向", type: "B"},
            {text: "让陌生人快速信任自己的沟通魔法", type: "C"},
            {text: "将脑海中的想象变成实体的创作魔法", type: "D"}
        ]
    },
    {
        question: "6. 梦中遇到迷路的小动物，你会？",
        options: [
            {text: "带着它飞向高空，从空中找回家的路", type: "A"},
            {text: "根据周边环境线索，推理出它的栖息地", type: "B"},
            {text: "耐心和它交流，了解它的经历后指引方向", type: "C"},
            {text: "画一张详细的地图，让它按图找到家", type: "D"}
        ]
    },
    {
        question: "7. 你梦到自己拥有一座城堡，城堡里你最喜欢的房间是？",
        options: [
            {text: "能俯瞰整个天空的悬浮露台", type: "A"},
            {text: "摆满各类谜题和机关的推理书房", type: "B"},
            {text: "能容纳多人聚会的交流大厅", type: "C"},
            {text: "有超大落地窗的阳光画室", type: "D"}
        ]
    },
    {
        question: "8. 梦中时间突然静止，你会做的第一件事是？",
        options: [
            {text: "趁静止时飞到从未去过的星球探索", type: "A"},
            {text: "研究时间静止的原理，尝试破解规律", type: "B"},
            {text: "观察身边人的表情，猜测他们的想法并记录", type: "C"},
            {text: "用静止的时间创作一幅巨型艺术作品", type: "D"}
        ]
    },
    {
        question: "9. 你梦到自己能和一个神话人物对话，你选择的是？",
        options: [
            {text: "宙斯（掌控天空与雷电，有领导力）", type: "A"},
            {text: "雅典娜（智慧与逻辑之神，擅长谋略）", type: "B"},
            {text: "赫尔墨斯（沟通与旅行之神，擅长表达）", type: "C"},
            {text: "阿波罗（艺术与光明之神，富有创造力）", type: "D"}
        ]
    },
    {
        question: "10. 梦醒后，你对梦境最深刻的记忆是？",
        options: [
            {text: "飞翔时的自由感和俯瞰世界的视野", type: "A"},
            {text: "解开谜题后带来的成就感和满足感", type: "B"},
            {text: "和他人交谈时的愉悦与共鸣感", type: "C"},
            {text: "创作作品时的沉浸感和灵感迸发的瞬间", type: "D"}
        ]
    },
    {
        question: "11. 梦中学习新知识时，你更喜欢的方式是？",
        options: [
            {text: "通过实践和尝试，在错误中学习", type: "A"},
            {text: "通过系统化的课程和逻辑推导", type: "B"},
            {text: "通过与他人讨论和分享观点", type: "C"},
            {text: "通过观察和模仿大师的作品", type: "D"}
        ]
    },
    {
        question: "12. 梦中遇到难题时，你的第一反应是？",
        options: [
            {text: "尝试从未用过的新方法", type: "A"},
            {text: "分析问题的根本原因", type: "B"},
            {text: "寻求他人的意见和建议", type: "C"},
            {text: "从美的角度重新审视问题", type: "D"}
        ]
    },
    {
        question: "13. 梦中做决策时，你主要依据？",
        options: [
            {text: "直觉和对未来的预感", type: "A"},
            {text: "数据和事实分析", type: "B"},
            {text: "对他人的影响和感受", type: "C"},
            {text: "美感和和谐度", type: "D"}
        ]
    },
    {
        question: "14. 梦中与他人合作时，你的角色通常是？",
        options: [
            {text: "提出创新想法的发起者", type: "A"},
            {text: "确保计划合理性的分析者", type: "B"},
            {text: "协调团队关系的沟通者", type: "C"},
            {text: "提升成果美感的设计者", type: "D"}
        ]
    },
    {
        question: "15. 梦中的工作环境，你更喜欢？",
        options: [
            {text: "灵活自由、可以随时变化的空间", type: "A"},
            {text: "整洁有序、工具齐全的空间", type: "B"},
            {text: "开放共享、便于交流的空间", type: "C"},
            {text: "有艺术感、能激发灵感的空间", type: "D"}
        ]
    },
    {
        question: "16. 梦中评估一个想法时，你最先考虑？",
        options: [
            {text: "创新性和突破潜力", type: "A"},
            {text: "可行性和风险控制", type: "B"},
            {text: "团队接受度和影响力", type: "C"},
            {text: "美感和情感共鸣力", type: "D"}
        ]
    },
    {
        question: "17. 梦中庆祝成功时，你倾向于？",
        options: [
            {text: "规划下一个更大的目标", type: "A"},
            {text: "分析成功的关键因素", type: "B"},
            {text: "与团队分享喜悦和感谢", type: "C"},
            {text: "用艺术形式记录这一时刻", type: "D"}
        ]
    },
    {
        question: "18. 梦中遇到批评时，你的反应是？",
        options: [
            {text: "看作改进和创新的机会", type: "A"},
            {text: "理性分析批评的合理性", type: "B"},
            {text: "关注批评背后的情感需求", type: "C"},
            {text: "关注表达方式的美感和真诚", type: "D"}
        ]
    },
    {
        question: "19. 梦中的理想假期是？",
        options: [
            {text: "探险未知的地方，尝试全新体验", type: "A"},
            {text: "学习新技能或深入研究某个主题", type: "B"},
            {text: "与亲友深度交流，建立美好回忆", type: "C"},
            {text: "沉浸在艺术和文化体验中", type: "D"}
        ]
    },
    {
        question: "20. 梦中解决冲突时，你倾向于？",
        options: [
            {text: "提出双方都没想到的新方案", type: "A"},
            {text: "找出冲突的逻辑根源", type: "B"},
            {text: "促进双方的理解和沟通", type: "C"},
            {text: "创造和谐的氛围化解矛盾", type: "D"}
        ]
    },
    {
        question: "21. 梦中获得资源时，你首先用于？",
        options: [
            {text: "尝试有风险但有潜力的新项目", type: "A"},
            {text: "优化现有系统，提高效率", type: "B"},
            {text: "改善团队关系和合作环境", type: "C"},
            {text: "提升环境的美感和舒适度", type: "D"}
        ]
    },
    {
        question: "22. 梦中衡量成功的标准是？",
        options: [
            {text: "创造了多少新价值", type: "A"},
            {text: "解决了多少复杂问题", type: "B"},
            {text: "帮助了多少人成长", type: "C"},
            {text: "创造了多少美好体验", type: "D"}
        ]
    },
    {
        question: "23. 梦中面对不确定性时，你的态度是？",
        options: [
            {text: "拥抱不确定性，视为机会", type: "A"},
            {text: "努力收集信息，减少不确定性", type: "B"},
            {text: "与他人讨论，分担不确定性", type: "C"},
            {text: "用艺术表达不确定性的美", type: "D"}
        ]
    },
    {
        question: "24. 梦中学习新技能时，你更注重？",
        options: [
            {text: "能否用于创造新事物", type: "A"},
            {text: "背后的原理和逻辑", type: "B"},
            {text: "能否更好地与人连接", type: "C"},
            {text: "技能本身的艺术性", type: "D"}
        ]
    },
    {
        question: "25. 梦中理想的生活方式是？",
        options: [
            {text: "不断突破自我的创新生活", type: "A"},
            {text: "井然有序的理性生活", type: "B"},
            {text: "充满温暖连接的社交生活", type: "C"},
            {text: "充满美感和灵感的生活", type: "D"}
        ]
    },
    {
        question: "26. 梦中评价一个理论时，你注重？",
        options: [
            {text: "是否能启发新思考", type: "A"},
            {text: "逻辑是否严密自洽", type: "B"},
            {text: "是否能被广泛理解和接受", type: "C"},
            {text: "表述是否优美简洁", type: "D"}
        ]
    },
    {
        question: "27. 梦中设计产品时，你最先考虑？",
        options: [
            {text: "创新功能和用户体验", type: "A"},
            {text: "系统架构和技术可行性", type: "B"},
            {text: "用户情感和社会影响", type: "C"},
            {text: "视觉美感和品牌调性", type: "D"}
        ]
    },
    {
        question: "28. 梦中面对复杂信息时，你习惯？",
        options: [
            {text: "找出其中蕴含的新模式", type: "A"},
            {text: "分类整理，建立结构", type: "B"},
            {text: "提炼要点，便于传播", type: "C"},
            {text: "用视觉化方式呈现", type: "D"}
        ]
    },
    {
        question: "29. 梦中理想的学习环境是？",
        options: [
            {text: "可以自由探索的实验室", type: "A"},
            {text: "安静有序的图书馆", type: "B"},
            {text: "可以讨论交流的沙龙", type: "C"},
            {text: "充满艺术品的画廊", type: "D"}
        ]
    },
    {
        question: "30. 梦中回顾过去时，你最关注？",
        options: [
            {text: "突破和创新的时刻", type: "A"},
            {text: "重要决策和转折点", type: "B"},
            {text: "重要的人际关系", type: "C"},
            {text: "美好的体验和感受", type: "D"}
        ]
    }
];

function initializeTest() {
    let currentQuestion = 0;
    const answers = new Array(testQuestions.length).fill(null);
    
    const savedProgress = localStorage.getItem('dreamTestProgress');
    if (savedProgress) {
        const progress = JSON.parse(savedProgress);
        currentQuestion = progress.currentQuestion || 0;
        if (progress.answers) {
            for (let i = 0; i < progress.answers.length; i++) {
                if (progress.answers[i] !== null) {
                    answers[i] = progress.answers[i];
                }
            }
        }
    }
    
    updateProgressBar(currentQuestion);
    
    showQuestion(currentQuestion);
    
    const answerModal = document.getElementById('answerModal');
    const closeAnswerModal = document.getElementById('closeAnswerModal');
    const confirmAnswerModal = document.getElementById('confirmAnswerModal');
    const answerModalMessage = document.getElementById('answerModalMessage');
    const modalOverlay = answerModal.querySelector('.modal-overlay');
    
    function showAnswerModal(message) {
        answerModalMessage.textContent = message;
        answerModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function hideAnswerModal() {
        answerModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    closeAnswerModal.addEventListener('click', hideAnswerModal);
    confirmAnswerModal.addEventListener('click', hideAnswerModal);
    modalOverlay.addEventListener('click', hideAnswerModal);
    
    document.addEventListener('click', function(e) {
        if (e.target.closest('.option')) {
            const optionElement = e.target.closest('.option');
            const questionIndex = parseInt(optionElement.dataset.questionIndex);
            const optionIndex = parseInt(optionElement.dataset.optionIndex);
            
            answers[questionIndex] = optionIndex;
            
            saveProgress(currentQuestion, answers);
            
            showQuestion(currentQuestion);
            
            setTimeout(function() {
                if (questionIndex < testQuestions.length - 1) {
                    currentQuestion++;
                    updateProgressBar(currentQuestion);
                    showQuestion(currentQuestion);
                }
            }, 300);
        }
        
        
    });
    
    function showQuestion(index) {
        const question = testQuestions[index];
        const questionCard = document.querySelector('.question-card');
        const questionCounter = document.querySelector('.question-counter');
        
        questionCounter.textContent = `第 ${index + 1} 题 / 共 ${testQuestions.length} 题`;
        
        let optionsHtml = '';
        question.options.forEach((option, i) => {
            const isSelected = answers[index] === i;
            optionsHtml += `
                <div class="option ${isSelected ? 'selected' : ''}" 
                     data-question-index="${index}" 
                     data-option-index="${i}">
                    <span class="option-letter">${option.type}</span>
                    ${option.text}
                </div>
            `;
        });
        
        let navigationHtml = '';
        if (testQuestions.length > 1) {
            const isLastQuestion = index === testQuestions.length - 1;
            const nextButtonText = isLastQuestion ? '查看结果' : '下一题';
            const nextButtonClass = isLastQuestion ? 'result-button' : 'next-button';
            const nextButtonIcon = isLastQuestion ? '<i class="fas fa-paper-plane"></i>' : '<i class="fas fa-chevron-right"></i>';
            const nextButtonTarget = isLastQuestion ? 'result' : index + 1;
            
            navigationHtml = `
                <div class="navigation-buttons">
                    <button class="nav-button prev-button" ${index === 0 ? 'disabled' : ''} data-target="${index - 1}">
                        <i class="fas fa-chevron-left"></i> 上一题
                    </button>
                    <button class="nav-button ${nextButtonClass}" data-target="${nextButtonTarget}">
                        ${nextButtonText} ${nextButtonIcon}
                    </button>
                </div>
            `;
        }
        
        questionCard.innerHTML = `
            <h2>${question.question}</h2>
            <div class="options">${optionsHtml}</div>
            ${navigationHtml}
        `;
        
        addNavigationEvents();
    }
    
    function addNavigationEvents() {
        const questionCard = document.querySelector('.question-card');
        
        const prevButton = questionCard.querySelector('.prev-button');
        if (prevButton) {
            prevButton.addEventListener('click', function() {
                const targetIndex = parseInt(this.dataset.target);
                if (targetIndex >= 0) {
                    currentQuestion = targetIndex;
                    updateProgressBar(currentQuestion);
                    showQuestion(currentQuestion);
                }
            });
        }
        
        const nextButton = questionCard.querySelector('.next-button');
        if (nextButton) {
            nextButton.addEventListener('click', function() {
                if (answers[currentQuestion] === null) {
                    showAnswerModal('请先选择一个答案再继续下一题');
                    return;
                }
                
                const targetIndex = parseInt(this.dataset.target);
                if (targetIndex < testQuestions.length) {
                    currentQuestion = targetIndex;
                    updateProgressBar(currentQuestion);
                    showQuestion(currentQuestion);
                }
            });
        }
        
        const resultButton = questionCard.querySelector('.result-button');
        if (resultButton) {
            resultButton.addEventListener('click', function() {
                if (answers[currentQuestion] === null) {
                    showAnswerModal('请先选择一个答案再查看结果');
                    return;
                }
                
                submitTest(answers);
            });
        }
    }
    
    function updateProgressBar(currentIndex) {
        const progressPercentage = ((currentIndex + 1) / testQuestions.length) * 100;
        document.querySelector('.progress').style.width = `${progressPercentage}%`;
    }
    
    function saveProgress(currentQuestion, answers) {
        const progress = {
            currentQuestion,
            answers,
            timestamp: new Date().getTime()
        };
        localStorage.setItem('dreamTestProgress', JSON.stringify(progress));
    }
    
    function submitTest(answers) {
        const scores = {A: 0, B: 0, C: 0, D: 0};
        
        answers.forEach((answerIndex, questionIndex) => {
            if (answerIndex !== null) {
                const optionType = testQuestions[questionIndex].options[answerIndex].type;
                scores[optionType]++;
            }
        });
        
        let talentType = 'A';
        let maxScore = scores.A;
        
        if (scores.B > maxScore) {
            talentType = 'B';
            maxScore = scores.B;
        }
        if (scores.C > maxScore) {
            talentType = 'C';
            maxScore = scores.C;
        }
        if (scores.D > maxScore) {
            talentType = 'D';
            maxScore = scores.D;
        }
        
        const distributionType = calculateDistributionType(scores);
        
        localStorage.setItem('dreamTestResult', JSON.stringify({
            scores,
            talentType,
            answers,
            distributionType,
            timestamp: new Date().getTime()
        }));
        
        localStorage.removeItem('dreamTestProgress');
        
        window.location.href = 'result.html';
    }
    
    function calculateDistributionType(scores) {
        const values = Object.values(scores);
        const max = Math.max(...values);
        const min = Math.min(...values);
        const range = max - min;
        
        if (range <= 2) {
            return 'balanced';
        } else if (range <= 4) {
            return 'specialized';
        } else {
            return 'extreme';
        }
    }
}

const talentDetailsConfig = {
    A: {
        title: "自由创造者",
        subtitle: "创新领导力 + 想象力",
        color: "#4A90E2",
        icon: "fas fa-feather-alt",
        strengths: [
            {
                title: "突破性思维",
                icon: "fas fa-lightbulb",
                description: "你拥有跳出框架思考的能力，在面对传统问题时能提出创新解决方案。这种思维模式让你在团队中常常成为'点子王'。"
            },
            {
                title: "愿景领导力",
                icon: "fas fa-users",
                description: "你能描绘出令人向往的未来图景，并激励他人共同前进。在项目中，你擅长将抽象概念转化为具体目标。"
            },
            {
                title: "快速适应力",
                icon: "fas fa-sync-alt",
                description: "面对变化时，你能迅速调整策略并找到新的机会点。这种灵活性让你在不确定环境中表现出色。"
            }
        ],
        manifestations: [
            "在工作中，你经常是第一个提出新想法或改进方案的人",
            "你喜欢将复杂概念简化为易懂的视觉图表或比喻",
            "在团队讨论中，你倾向于关注'我们还能做什么'而非'我们不能做什么'",
            "你享受规划未来蓝图的过程，即使细节尚未明确",
            "面对规则和流程，你首先思考的是其目的而非盲目遵守"
        ],
        activationSuggestions: [
            {
                title: "每月头脑风暴",
                description: "设定每月一次的创意时间，不受限制地记录所有想法，然后挑选3个最可行的进行细化"
            },
            {
                title: "跨界学习",
                description: "每季度学习一个与工作无关的新领域，如艺术、哲学或科技，激发新的思维连接"
            },
            {
                title: "创意项目管理",
                description: "使用视觉化工具（如思维导图）管理项目，将抽象计划转化为具体行动步骤"
            },
            {
                title: "领导力实践",
                description: "主动承担小型项目领导角色，练习将愿景转化为团队共识和行动计划的能力"
            }
        ],
        careerPaths: {
            highlyMatched: [
                { title: "产品经理", description: "规划产品愿景并带领团队实现" },
                { title: "创业创始人", description: "从0到1构建商业想法" },
                { title: "创意总监", description: "领导创意团队产出创新方案" },
                { title: "战略顾问", description: "为企业提供突破性增长建议" }
            ],
            wellMatched: [
                { title: "用户体验设计师", description: "设计创新且人性化的产品体验" },
                { title: "市场营销策划", description: "策划有创意的市场活动" },
                { title: "教育创新者", description: "设计新的教学方法和课程" },
                { title: "项目经理", description: "领导团队完成创新项目" }
            ],
            potential: [
                { title: "风险投资人", description: "识别有潜力的创新项目" },
                { title: "未来趋势研究员", description: "研究并预测行业发展趋势" },
                { title: "社会企业家", description: "用创新方法解决社会问题" },
                { title: "科技作家", description: "将复杂科技概念转化为通俗内容" }
            ]
        },
        comparison: {
            vsLogic: {
                title: "自由创造者 vs 逻辑分析者",
                yourAdvantage: "宏观思考、创新突破、适应变化",
                learnFrom: "细节执行、数据分析、风险管理",
                collaboration: "与逻辑型同事搭档，他们帮你完善细节，你帮他们拓展视野"
            },
            vsArt: {
                title: "自由创造者 vs 艺术感知者",
                yourAdvantage: "战略规划、资源整合、目标导向",
                learnFrom: "审美表达、细节雕琢、情感共鸣",
                collaboration: "与艺术型伙伴合作，他们提升作品的质感，你确保作品的实现"
            },
            vsCommunication: {
                title: "自由创造者 vs 沟通协调者",
                yourAdvantage: "独立决策、愿景驱动、变革推动",
                learnFrom: "团队建设、冲突调解、情感支持",
                collaboration: "与沟通型伙伴配合，他们凝聚人心，你引领方向"
            }
        },
        actionPlan: {
            day1to10: {
                title: "自我认知深化",
                activities: [
                    "记录3个近期展现创造力的时刻",
                    "分析自己的创意流程，找出最佳状态",
                    "完成一项跨界学习任务，如学习绘画或编程",
                    "制定一个月的创意挑战计划",
                    "尝试一种新的头脑风暴方法"
                ]
            },
            day11to20: {
                title: "技能提升",
                activities: [
                    "学习项目管理基础",
                    "练习将抽象想法转化为具体计划",
                    "参加一次创新工作坊或讲座",
                    "阅读一本关于创新思维的书籍",
                    "向一位创新领域的专家请教"
                ]
            },
            day21to30: {
                title: "实践与应用",
                activities: [
                    "领导一个小型创新项目",
                    "尝试将创意应用到现有工作中",
                    "分享自己的创新经验",
                    "评估并优化创意流程",
                    "制定长期创新发展计划"
                ]
            }
        }
    },
    B: {
        title: "逻辑分析者",
        subtitle: "逻辑推理 + 问题解决",
        color: "#50C878",
        icon: "fas fa-brain",
        strengths: [
            {
                title: "结构化思维",
                icon: "fas fa-sitemap",
                description: "你擅长将复杂问题分解为可管理的部分，建立清晰的逻辑框架，这让你在解决难题时条理分明。"
            },
            {
                title: "数据洞察力",
                icon: "fas fa-chart-line",
                description: "你能从大量信息中提取关键数据，并通过数据分析发现问题的本质和解决方案。"
            },
            {
                title: "理性决策力",
                icon: "fas fa-balance-scale",
                description: "在面对决策时，你能保持冷静，权衡利弊，做出基于事实和逻辑的判断。"
            }
        ],
        manifestations: [
            "你喜欢解决复杂的谜题或问题，享受找出答案的过程",
            "在讨论中，你倾向于提问以澄清事实，而非直接表达观点",
            "你擅长制定详细的计划和时间表，确保任务有序进行",
            "你对数字敏感，能快速识别数据中的异常或趋势",
            "你喜欢阅读非虚构类书籍，尤其是科学、技术或哲学领域"
        ],
        activationSuggestions: [
            {
                title: "逻辑谜题训练",
                description: "每天花15-20分钟解决逻辑谜题，如数独、密室逃脱游戏或编程挑战"
            },
            {
                title: "数据分析实践",
                description: "选择一个感兴趣的话题，收集相关数据并进行分析，形成一份简短的报告"
            },
            {
                title: "批判性思维练习",
                description: "对日常遇到的信息进行批判性分析，质疑假设，验证证据"
            },
            {
                title: "问题解决框架学习",
                description: "学习并应用结构化问题解决框架，如麦肯锡7S模型或PDCA循环"
            }
        ],
        careerPaths: {
            highlyMatched: [
                { title: "数据分析师", description: "通过数据分析为业务决策提供支持" },
                { title: "软件工程师", description: "设计和开发软件系统" },
                { title: "财务分析师", description: "分析财务数据，评估业务表现" },
                { title: "科学家", description: "进行科学研究和实验" }
            ],
            wellMatched: [
                { title: "工程师", description: "设计和构建各种系统和产品" },
                { title: "律师", description: "分析法律文件和案例，提供法律建议" },
                { title: "医生", description: "诊断和治疗疾病" },
                { title: "会计师", description: "管理和审计财务记录" }
            ],
            potential: [
                { title: "咨询顾问", description: "为企业提供专业咨询服务" },
                { title: "研究员", description: "进行深入的研究工作" },
                { title: "统计学家", description: "应用统计学方法解决问题" },
                { title: "分析师", description: "分析各种数据和信息" }
            ]
        },
        comparison: {
            vsCreative: {
                title: "逻辑分析者 vs 自由创造者",
                yourAdvantage: "严谨分析、细节把控、风险控制",
                learnFrom: "创新思维、宏观视野、灵活变通",
                collaboration: "与创新型伙伴合作，他们提供灵感，你确保可行性"
            },
            vsArt: {
                title: "逻辑分析者 vs 艺术感知者",
                yourAdvantage: "理性思考、客观判断、系统规划",
                learnFrom: "审美表达、情感共鸣、直觉洞察",
                collaboration: "与艺术型同事搭档，他们带来创意，你提供结构"
            },
            vsCommunication: {
                title: "逻辑分析者 vs 沟通协调者",
                yourAdvantage: "独立思考、专注执行、数据驱动",
                learnFrom: "团队建设、情感支持、人际沟通",
                collaboration: "与沟通型伙伴配合，他们处理人际关系，你解决技术问题"
            }
        },
        actionPlan: {
            day1to10: {
                title: "逻辑思维强化",
                activities: [
                    "每天完成3道逻辑题",
                    "学习并应用一种新的分析框架",
                    "练习用数据支持观点",
                    "分析一个复杂问题并写出解决方案",
                    "阅读一本关于逻辑思维的书籍"
                ]
            },
            day11to20: {
                title: "技能应用",
                activities: [
                    "完成一个小型数据分析项目",
                    "学习一门编程语言或工具",
                    "参与一个需要解决问题的团队项目",
                    "练习撰写清晰的分析报告",
                    "向一位专业分析师请教"
                ]
            },
            day21to30: {
                title: "深化与提升",
                activities: [
                    "解决一个复杂的实际问题",
                    "学习高级分析技术",
                    "分享自己的分析方法和经验",
                    "评估并优化自己的分析流程",
                    "制定长期学习计划"
                ]
            }
        }
    },
    C: {
        title: "沟通协调者",
        subtitle: "共情表达 + 人际协调",
        color: "#FF6B6B",
        icon: "fas fa-comments",
        strengths: [
            {
                title: "深度共情",
                icon: "fas fa-heart",
                description: "你能敏锐感知他人情绪，理解不同观点背后的需求和感受，这让你在人际互动中极具亲和力。"
            },
            {
                title: "高效沟通",
                icon: "fas fa-comments",
                description: "你擅长用清晰、生动的方式表达自己的想法，同时善于倾听他人的意见，实现有效的双向沟通。"
            },
            {
                title: "团队协调",
                icon: "fas fa-handshake",
                description: "你能有效地协调团队成员之间的关系，化解冲突，促进合作，确保团队目标的实现。"
            }
        ],
        manifestations: [
            "你经常被朋友或同事寻求建议和支持",
            "你擅长调解冲突，帮助他人解决分歧",
            "你能轻松适应不同的社交场合和人群",
            "你喜欢团队合作，享受与他人共同完成任务的过程",
            "你对他人的情绪变化敏感，能及时做出反应"
        ],
        activationSuggestions: [
            {
                title: "主动倾听练习",
                description: "每天花15分钟专注倾听他人，不打断，不评判，只反馈理解"
            },
            {
                title: "共情训练",
                description: "尝试从不同人的角度看待问题，写共情日记记录感受"
            },
            {
                title: "沟通技巧学习",
                description: "学习非暴力沟通、演讲技巧等沟通方法"
            },
            {
                title: "团队协调实践",
                description: "主动承担团队中的协调角色，组织一次团队活动或会议"
            }
        ],
        careerPaths: {
            highlyMatched: [
                { title: "人力资源专员", description: "管理和协调人力资源相关事务" },
                { title: "销售经理", description: "负责销售团队管理和业务拓展" },
                { title: "心理咨询师", description: "提供心理咨询和支持" },
                { title: "教师", description: "教育和引导学生" }
            ],
            wellMatched: [
                { title: "公关专员", description: "管理企业公共关系" },
                { title: "培训师", description: "设计和实施培训课程" },
                { title: "社会工作者", description: "帮助和支持需要帮助的人群" },
                { title: "客户服务经理", description: "管理客户服务团队和事务" }
            ],
            potential: [
                { title: "教练", description: "指导和支持他人成长" },
                { title: "调解员", description: "调解纠纷和冲突" },
                { title: "演讲者", description: "进行演讲和分享" },
                { title: "顾问", description: "提供专业咨询服务" }
            ]
        },
        comparison: {
            vsCreative: {
                title: "沟通协调者 vs 自由创造者",
                yourAdvantage: "团队凝聚、情感支持、关系维护",
                learnFrom: "创新突破、宏观规划、独立决策",
                collaboration: "与创新型领导搭档，他们规划愿景，你凝聚团队"
            },
            vsLogic: {
                title: "沟通协调者 vs 逻辑分析者",
                yourAdvantage: "情感洞察、人际沟通、团队建设",
                learnFrom: "理性思考、数据驱动、系统规划",
                collaboration: "与逻辑型同事配合，他们提供分析，你处理人际关系"
            },
            vsArt: {
                title: "沟通协调者 vs 艺术感知者",
                yourAdvantage: "人际沟通、团队协调、实用导向",
                learnFrom: "审美表达、情感共鸣、创意洞察",
                collaboration: "与艺术型伙伴合作，他们带来创意，你确保落地"
            }
        },
        actionPlan: {
            day1to10: {
                title: "共情与沟通基础",
                activities: [
                    "每天练习主动倾听",
                    "学习非暴力沟通技巧",
                    "记录自己的情绪反应和沟通方式",
                    "尝试从他人角度看待问题",
                    "阅读一本关于人际沟通的书籍"
                ]
            },
            day11to20: {
                title: "团队协调能力",
                activities: [
                    "组织一次团队活动",
                    "学习团队建设技巧",
                    "练习调解一次模拟冲突",
                    "参与一个团队项目并担任协调角色",
                    "向一位优秀的团队领导者请教"
                ]
            },
            day21to30: {
                title: "实践与应用",
                activities: [
                    "主导一个团队项目",
                    "设计并实施一次培训或工作坊",
                    "解决一个实际的团队冲突",
                    "分享自己的沟通和协调经验",
                    "制定长期的个人发展计划"
                ]
            }
        }
    },
    D: {
        title: "艺术感知者",
        subtitle: "审美感知 + 创意创作",
        color: "#9B59B6",
        icon: "fas fa-palette",
        strengths: [
            {
                title: "审美敏锐度",
                icon: "fas fa-eye",
                description: "你对色彩、形式、比例有天然的敏感度，能发现日常生活中的美，并将其融入创作中。"
            },
            {
                title: "情感表达力",
                icon: "fas fa-paint-brush",
                description: "你擅长通过艺术形式表达复杂的情感和想法，创造出能引起他人共鸣的作品。"
            },
            {
                title: "创意想象力",
                icon: "fas fa-image",
                description: "你拥有丰富的想象力，能将抽象的概念转化为具体的视觉或听觉体验。"
            }
        ],
        manifestations: [
            "你喜欢参观艺术展览、音乐会或其他文化活动",
            "你经常有创造性的想法，喜欢尝试不同的创作形式",
            "你对色彩、音乐、文字等艺术元素敏感",
            "你享受独处的创作时间，能长时间专注于创作",
            "你喜欢收藏或欣赏各种形式的艺术作品"
        ],
        activationSuggestions: [
            {
                title: "感官开放练习",
                description: "每天花10分钟专注观察周围的环境，记录下美的细节"
            },
            {
                title: "创意表达",
                description: "每周尝试一种新的创作形式，如绘画、写作、摄影等"
            },
            {
                title: "艺术欣赏",
                description: "参观艺术展览，欣赏不同风格的艺术作品"
            },
            {
                title: "灵感收集",
                description: "建立灵感库，记录日常看到的美的事物和创意想法"
            }
        ],
        careerPaths: {
            highlyMatched: [
                { title: "设计师", description: "设计各种视觉或产品" },
                { title: "艺术家", description: "创作艺术作品" },
                { title: "音乐家", description: "创作和演奏音乐" },
                { title: "作家", description: "写作和创作" }
            ],
            wellMatched: [
                { title: "摄影师", description: "拍摄和创作摄影作品" },
                { title: "广告创意", description: "设计和策划广告" },
                { title: "室内设计师", description: "设计和装饰室内空间" },
                { title: "时尚设计师", description: "设计时尚产品" }
            ],
            potential: [
                { title: "艺术教师", description: "教授艺术相关课程" },
                { title: "艺术策展人", description: "策划和组织艺术展览" },
                { title: "创意总监", description: "领导创意团队" },
                { title: "艺术治疗师", description: "使用艺术进行心理治疗" }
            ]
        },
        comparison: {
            vsCreative: {
                title: "艺术感知者 vs 自由创造者",
                yourAdvantage: "审美表达、情感深度、细节雕琢",
                learnFrom: "宏观规划、资源整合、目标导向",
                collaboration: "与创造型伙伴合作，他们把握整体方向，你负责审美细节"
            },
            vsLogic: {
                title: "艺术感知者 vs 逻辑分析者",
                yourAdvantage: "情感共鸣、创意表达、直觉洞察",
                learnFrom: "理性思考、系统规划、数据分析",
                collaboration: "与逻辑型同事搭档，他们提供结构，你带来创意"
            },
            vsCommunication: {
                title: "艺术感知者 vs 沟通协调者",
                yourAdvantage: "深度创作、情感表达、独立思考",
                learnFrom: "人际沟通、团队协调、实用导向",
                collaboration: "与沟通型伙伴配合，他们处理人际关系，你专注创作"
            }
        },
        actionPlan: {
            day1to10: {
                title: "感知与表达",
                activities: [
                    "每天进行15分钟的感官观察练习",
                    "尝试一种新的创作形式",
                    "参观一次艺术展览",
                    "建立灵感收集库",
                    "阅读一本关于艺术或创意的书籍"
                ]
            },
            day11to20: {
                title: "技能提升",
                activities: [
                    "学习一种新的创作技巧或工具",
                    "参加一次艺术工作坊或课程",
                    "创作一个系列作品",
                    "向一位艺术家请教创作经验",
                    "尝试将创意应用到日常用品设计中"
                ]
            },
            day21to30: {
                title: "展示与分享",
                activities: [
                    "举办一次小型作品展或分享会",
                    "将创作过程记录并分享",
                    "接受他人的反馈并优化作品",
                    "建立个人作品集",
                    "制定长期的创作计划"
                ]
            }
        }
    }
};

function displayResult() {
    const talentResultIcon = document.querySelector('.talent-result-icon');
    if (!talentResultIcon) {
        return;
    }
    
    const resultData = JSON.parse(localStorage.getItem('dreamTestResult'));
    if (!resultData) {
        window.location.href = 'index.html';
        return;
    }
    
    const {scores, talentType, answers, distributionType} = resultData;
    
    const talent = talentDetailsConfig[talentType];
    if (!talent) return;
    
    talentResultIcon.style.backgroundColor = talent.color;
    talentResultIcon.innerHTML = `<i class="${talent.icon}"></i>`;
    
    const resultTitle = document.querySelector('.result-title');
    if (resultTitle) resultTitle.textContent = talent.title;
    
    const resultSubtitle = document.querySelector('.result-subtitle');
    if (resultSubtitle) resultSubtitle.textContent = talent.subtitle;
    
    const scoreBars = document.querySelectorAll('.score-bar');
    const scoreValues = document.querySelectorAll('.score-value');
    
    const scoreEntries = Object.entries(scores);
    const maxScore = Math.max(...Object.values(scores));
    
    scoreEntries.forEach(([type, score], index) => {
        const percentage = (score / maxScore) * 100;
        const talentInfo = talentDetailsConfig[type];
        
        if (scoreBars[index]) {
            scoreBars[index].style.width = `${percentage}%`;
            scoreBars[index].style.backgroundColor = talentInfo.color;
        }
        
        if (scoreValues[index]) {
            scoreValues[index].textContent = `${score}分`;
        }
    });
    
    updateDistributionType(distributionType);
}

function updateDistributionType(type) {
    const distributionInfo = {
        balanced: {
            title: "平衡型",
            description: "你的天赋分布相对均衡，在多个维度都有不错的表现。",
            suggestion: "充分发挥你的全面优势，尝试跨界合作，成为团队中的多面手。"
        },
        specialized: {
            title: "专长型",
            description: "你在某个或几个天赋维度上表现突出，有明显的专长。",
            suggestion: "专注发展你的核心优势，让专长成为你的名片和核心竞争力。"
        },
        extreme: {
            title: "极端型",
            description: "你的某个天赋维度特别突出，形成了鲜明的个人特色。",
            suggestion: "将你的极端天赋与其他领域结合，创造独特的价值和影响力。"
        }
    };
    
    const info = distributionInfo[type] || distributionInfo.balanced;
    
    const distributionTitle = document.getElementById('distributionTitle');
    if (distributionTitle) {
        distributionTitle.textContent = info.title;
    }
    
    const distributionDescription = document.getElementById('distributionDescription');
    if (distributionDescription) {
        distributionDescription.textContent = info.description;
    }
    
    const distributionSuggestion = document.getElementById('distributionSuggestion');
    if (distributionSuggestion) {
        distributionSuggestion.textContent = info.suggestion;
    }
}