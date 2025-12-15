import React, { useState, useEffect, useRef } from 'react';

// --- 课程数据结构 (模拟数据库) ---
const courseData = [
  {
    id: 1, title: "第1周：财务语言与经营底色", days: [
      { id: "1-1", title: "Day 1: 财务视角看经营", content: "核心概念：资金流与业务流的匹配。总经理不应只盯着利润，更要盯着现金流转速度。", type: "concept" },
      { id: "1-2", title: "Day 2: 资产负债表深读", content: "资产=负债+所有者权益。对于BU总来说，重点关注'应收账款'（钱回没回来）和'存货'（货卖没卖掉）。", type: "concept" },
      { id: "1-3", title: "Day 3: 利润表的陷阱", content: "毛利(Gross Margin)反映产品竞争力，EBITDA反映经营能力，净利反映最终结果。不要被收入增长迷惑。", type: "concept" },
      { id: "1-4", title: "Day 4: 现金流量表", content: "经营性现金流是企业的血液。如果利润为正但现金流持续为负，企业离倒闭不远了。", type: "concept" },
      { id: "1-5", title: "Day 5: 周末实战案例", content: "【AI互动环节】请分析提供的报表，指出该企业是否存在存货积压风险。", type: "case" },
    ]
  },
  {
    id: 2, title: "第2周：经营分析与效率", days: [
      { id: "2-1", title: "Day 1: 杜邦分析法", content: "ROE = 销售净利率 × 资产周转率 × 权益乘数。你是靠卖得贵、转得快，还是借钱多赚钱？", type: "concept" },
      { id: "2-2", title: "Day 2: 营运资金管理", content: "CCC现金循环周期：从付钱给供应商到从客户那里收回钱，中间隔了多少天？越短越好。", type: "concept" },
    ]
  }
];

// --- 模拟 AI 助教响应 ---
const mockAIResponse = (input, dayContext) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (dayContext.type === 'case') {
        resolve(`👩‍💼 CFO助手：针对您提到的关于“${dayContext.title}”的问题，在实战中，我们通常会关注...（这里会调用真实LLM API分析您的输入：${input}）\n\n请尝试思考：如果应收账款账期延长10天，对现金流会有什么影响？`);
      } else {
        resolve(`👩‍💼 CFO助手：很好的问题。关于${dayContext.title}，我们要记住核心一点：财务数据是业务结果的投影。您的理解非常接近本质。要不要做个小测验？`);
      }
    }, 1000);
  });
};

export default function FinanceCourseApp() {
  const [currentWeek, setCurrentWeek] = useState(0);
  const [currentDay, setCurrentDay] = useState(0);
  const [messages, setMessages] = useState([{ role: 'system', text: '您好，我是您的专属AI财务顾问。准备好开始今天的学习了吗？' }]);
  const [inputMsg, setInputMsg] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const activeDay = courseData[currentWeek].days[currentDay];

  const handleSendMessage = async () => {
    if (!inputMsg.trim()) return;
    
    const newMsg = { role: 'user', text: inputMsg };
    setMessages(prev => [...prev, newMsg]);
    setInputMsg('');
    setIsTyping(true);

    // 模拟 AI 回复
    const responseText = await mockAIResponse(inputMsg, activeDay);
    
    setMessages(prev => [...prev, { role: 'system', text: responseText }]);
    setIsTyping(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
      {/* 侧边栏：课程导航 */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold flex items-center gap-2">
            📊 GM财务训练营
          </h1>
          <p className="text-xs text-slate-400 mt-2">为期1个月的进阶计划</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {courseData.map((week, wIndex) => (
            <div key={week.id}>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{week.title}</h3>
              <div className="space-y-1">
                {week.days.map((day, dIndex) => (
                  <button
                    key={day.id}
                    onClick={() => { setCurrentWeek(wIndex); setCurrentDay(dIndex); }}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm flex items-center gap-2 transition-colors ${
                      wIndex === currentWeek && dIndex === currentDay 
                        ? 'bg-blue-600 text-white' 
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{wIndex === currentWeek && dIndex === currentDay ? '▶️' : '⚪'}</span>
                    <span className="truncate">{day.title}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 主内容区域 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 顶部标题栏 */}
        <header className="bg-white border-b border-gray-200 p-6 shadow-sm z-10">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{activeDay.title}</h2>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs font-medium">进行中</span>
                <span>⏱️ 预计学习时长：15分钟</span>
              </div>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition">
              📝 生成今日学习摘要
            </button>
          </div>
        </header>

        <main className="flex-1 flex overflow-hidden">
          {/* 左侧：学习内容 */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <div className="prose prose-blue max-w-none">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">今日核心知识点</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {activeDay.content}
                </p>
                
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                  <h4 className="font-bold text-blue-900 mb-1">💡 GM 思考题</h4>
                  <p className="text-blue-800 text-sm">
                    {activeDay.type === 'case' 
                      ? "如果你是该BU负责人，面对库存积压，第一刀应该砍向哪里？采购还是销售政策？" 
                      : "回想一下，上个月你们部门的EBITDA是多少？和净利润差异大吗？为什么？"}
                  </p>
                </div>

                <div className="mt-8 p-4 border border-dashed border-gray-300 rounded-lg text-center text-gray-500">
                  📺 此处可嵌入视频讲解或具体的财务报表图表...
                </div>
              </div>
            </div>
          </div>

          {/* 右侧：AI 互动侧边栏 */}
          <div className="w-96 bg-white border-l border-gray-200 flex flex-col shadow-xl">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                🤖 AI 案例导师
              </h3>
              <span className="text-xs text-gray-400">Powered by LLM</span>
            </div>
            
            {/* 聊天记录 */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-none shadow-md' 
                      : 'bg-white border border-gray-200 text-gray-700 rounded-bl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-bl-none text-gray-400 text-xs italic">
                    🤔 正在思考案例分析...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* 输入框 */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="relative">
                <input
                  type="text"
                  value={inputMsg}
                  onChange={(e) => setInputMsg(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="针对今日课程提问或是进行测验..."
                  className="w-full pl-4 pr-12 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                />
                <button 
                  onClick={handleSendMessage}
                  className="absolute right-2 top-2 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  🚀
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}