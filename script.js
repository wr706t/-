// 关键词-剧情匹配表（完整剧情，无需修改）
const clueMap = {
    "边境村": "【初始线索】你出生于大陆最西端的边境村，村子被魔王的魔物侵扰多年，村长交给你一把生锈的“弑魔剑”，告诉你：“只有杀死魔王，才能终结苦难——但要小心‘轮回’。”",
    "弑魔剑": "【解锁伙伴·御姐】你握着弑魔剑前行至迷雾森林，遭遇魔物围攻时，被一身红袍、手持法杖的御姐“艾拉”救下。她是前魔法学院的叛逆法师，因看穿“轮回”真相被追杀，她说：“这把剑里藏着系统的印记，杀不了真正的魔王。”",
    "艾拉": "【解锁剧情】艾拉告诉你，历代勇者都带着同款弑魔剑，却没人能真正终结轮回。她提出同行，条件是找到“系统核心”——而线索在“水晶谷”的小萝莉 手中。",
    "水晶谷": "【解锁伙伴·小萝莉】抵达水晶谷，你发现一个抱着魔法水晶的小女孩“莉诺尔”，她能听懂水晶传递的“系统低语”。莉诺尔怯生生地说：“大哥哥，系统让我等你，它说‘不按规则来，才有活路’。”",
    "莉诺尔": "【解锁考验·第一关】莉诺尔的水晶发出光芒，开启第一重考验“信任之桥”：桥面由脆弱的水晶铺成，只有全员相信彼此，桥面才不会碎裂。艾拉用魔法加固，莉诺尔指引路线，你成功带队通过。",
    "信任之桥": "【解锁伙伴·电波宅男】考验终点，一个戴着眼镜、抱着机械装置的宅男“基德”突然跳出。他是技术狂，痴迷研究“系统漏洞”，手里的装置能干扰系统信号：“我跟踪你们好久了！你们是第一个通过信任之桥的队伍，有资格带我一起找系统bug！”",
    "基德": "【解锁考验·智慧之塔】基德破解了系统设置的智慧之塔门禁，塔内布满机关谜题。基德负责破译密码，艾拉用魔法摧毁陷阱，莉诺尔感知危险，你凭借勇气带头冲锋，四人成功抵达塔顶，获得“系统干扰器”。",
    "智慧之塔": "【解锁伙伴·勇猛大哥】离开智慧之塔时，遭遇系统派出的“轮回守卫”，危急时刻，一个手持巨斧、浑身是伤的壮汉“加尔”杀出。他是上一代勇者的伙伴，因拒绝参与轮回被系统追杀：“我等了太久，终于等到不被规则束缚的勇者！”",
    "加尔": "【解锁考验·勇气之巅】五人小队来到勇气之巅，系统降下终极考验：需有人自愿牺牲，才能打开通往魔王殿的大门。加尔欲挺身而出，艾拉却用魔法阻止：“系统就是想让我们内耗！基德，用干扰器！”基德启动装置，打破考验幻象，大门轰然开启。",
    "勇气之巅": "【解锁剧情·魔王殿】踏入魔王殿，昏暗的殿堂中央，魔王“莫尔”坐在王座上，没有敌意，反而苦笑：“勇者，你终于来了。历代勇者都是我的替身，杀死我，你会被系统注入魔王之力，成为新的轮回起点；放生我，系统会强制我杀死你们——唯有联手，才能对抗系统。”",
    "莫尔": "【解锁抉择】魔王递出“契约卷轴”：“选择吧——1. 拔剑杀我，继承魔王之位；2. 放下剑，相信我，联手破局；3. 放生我，独自离开（系统隐藏选项）。”",
    "杀": "【普通结局1·弑魔轮回】你挥剑刺穿莫尔的胸膛，他的力量涌入你的身体，红袍覆盖全身，瞳孔变成血色。系统声音响起：“轮回完成，新魔王诞生。”伙伴们惊恐地看着你，而你已经失去了自我，等待下一位勇者的出现。",
    "放生": "【普通结局2·背信悲剧】你放下剑，转身带着伙伴离开。刚走出魔王殿，莫尔的身影出现在身后，眼神冰冷：“系统规则不可违。”黑色能量爆发，你和伙伴们倒在血泊中，莫尔望着天空：“下一轮，希望有人能打破宿命。”",
    "联手": "【真结局·破解轮回】你接过契约卷轴，艾拉吟唱辅助魔法，莉诺尔用水晶连接所有人的力量，基德启动终极干扰器，加尔筑起防御屏障。魔王莫尔释放全部力量，与你合力冲向殿堂深处的“系统核心”。一声巨响后，系统崩溃，轮回诅咒解除。大陆上的魔物消失，人们不再被“勇者与魔王”的规则束缚，艾拉回到魔法学院，莉诺尔在水晶谷守护和平，基德成为大陆第一发明家，加尔开设了冒险酒馆，你和莫尔则隐居山林，见证着真正的幸福时代。"
};

// 获取页面元素
const keywordInput = document.getElementById("keywordInput");
const storyBox = document.getElementById("storyBox");
const tipText = document.getElementById("tipText");
let hasEnded = false; // 结局锁定，避免重复触发

// 核心搜索函数
function searchKeyword() {
    // 结局后禁止继续搜索
    if (hasEnded) {
        tipText.innerText = "游戏已结束，感谢参与冒险！刷新页面可重新开始～";
        tipText.style.color = "#ffd700";
        return;
    }

    const keyword = keywordInput.value.trim();
    // 判空
    if (!keyword) {
        tipText.innerText = "提示：请输入关键词后再探索！";
        tipText.style.color = "#ff6b6b";
        return;
    }
    // 判单关键词
    if (keyword.includes(" ")) {
        tipText.innerText = "提示：每次仅能输入单个关键词，请勿输入空格！";
        tipText.style.color = "#ff6b6b";
        keywordInput.value = "";
        return;
    }
    // 匹配线索
    if (clueMap.hasOwnProperty(keyword)) {
        const newContent = document.createElement("div");
        // 结局内容特殊样式
        if (keyword === "杀" || keyword === "放生" || keyword === "联手") {
            newContent.className = keyword === "联手" ? "ending true-ending" : "ending";
            hasEnded = true; // 触发结局锁定
        } else {
            newContent.className = "clue";
        }
        newContent.innerHTML = `<br/>${clueMap[keyword]}<br/>`;
        storyBox.appendChild(newContent);
        // 滚动到最新内容
        storyBox.scrollTop = storyBox.scrollHeight;
        // 提示成功
        tipText.innerText = "🎉 线索解锁成功！继续从新剧情中提取关键词吧～";
        tipText.style.color = "#98fb98";
    } else {
        tipText.innerText = `提示：无“${keyword}”相关线索，请重新提取关键词！`;
        tipText.style.color = "#ff6b6b";
    }
    // 清空输入框
    keywordInput.value = "";
}

// 回车键触发搜索
keywordInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        searchKeyword();
    }
});

// 本地进度保存（刷新不丢失剧情）
window.onload = function() {
    const savedStory = localStorage.getItem("adventureStory");
    if (savedStory) {
        storyBox.innerHTML = savedStory;
        hasEnded = localStorage.getItem("hasEnded") === "true";
        // 恢复滚动位置
        storyBox.scrollTop = localStorage.getItem("scrollPosition") || 0;
    }
};
// 监听剧情变化，保存进度
storyBox.addEventListener("DOMNodeInserted", function() {
    localStorage.setItem("adventureStory", storyBox.innerHTML);
    localStorage.setItem("hasEnded", hasEnded);
    localStorage.setItem("scrollPosition", storyBox.scrollTop);
});