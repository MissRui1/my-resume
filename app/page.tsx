"use client";

export default function Home() {
  return (
    <main style={styles.page}>
      
      {/* 🌊 动态背景光流（新增，不影响结构） */}
      <div style={styles.glowLayer}>
        <div style={styles.orb1}></div>
        <div style={styles.orb2}></div>
        <div style={styles.orb3}></div>
      </div>

      <div style={styles.container}>
        
        {/* HEADER */}
        <div style={styles.header}>
          <img src="/avatar.jpg" style={styles.avatar} />
      
          <div>
            <h1 style={styles.name}>张轩瑞</h1>
            <p style={styles.enname}>XuanRui Zhang</p>
            <p style={styles.identity}>
              Perception · Exploration · Creation
            </p>
          </div>
        </div>

        {/* ABOUT */}
        <div style={styles.section}>
          <h2 style={styles.title}>About</h2>
          <p style={styles.bio}>
            我是一个充满活力和创造力的女生，喜欢探索新事物，也享受在不同体验中发现世界的连接方式。
            
            喜欢用 AI 和开源工具把灵感快速做成产品，在不断动手与迭代中探索“从 idea 到 MVP”的创造过程。
            <br /><br />
            让灵感真正发生 💡🔥
          </p>
        </div>

        {/* INFO */}
        <div style={styles.section}>
          <h2 style={styles.title}>Info</h2>

          <div style={styles.infoGrid}>
            <div><b>学校</b><p>东北财经大学</p></div>
            <div><b>专业</b><p>金融科技</p></div>
            <div><b>年级</b><p>2024级 本科</p></div>
            <div><b>GitHub</b><p>github.com/MissRui1</p></div>
          </div>
        </div>

        {/* SKILLS */}
        <div style={styles.section}>
          <h2 style={styles.title}>Skills</h2>

          <div style={styles.skillRow}>
            {["Python", "Machine Learning", "NLP", "LLM Agents", "Data Analysis", "System Design"].map(
              (s) => (
                <span key={s} style={styles.skillTag}>
                  {s}
                </span>
              )
            )}
          </div>
        </div>

        {/* PROJECTS */}
        <div style={styles.section}>
          <h2 style={styles.title}>Selected Projects</h2>

          <div style={styles.projectGrid}>

            {[
              {
                img: "/projects/ai-trading.png",
                title: "多智能体交易系统",
                desc: "Agent驱动的供需决策与交易行为模拟"
              },
              {
                img: "/projects/sentiment.png",
                title: "金融舆情分析系统",
                desc: "基于NLP与大模型的风险识别与分析"
              },
              {
                img: "/projects/ev-predict.png",
                title: "电动车充电预测模型",
                desc: "生成式场景 + 真实数据预测系统"
              },
              {
                img: "/projects/xinyu-ai.png",
                title: "心愈AI情绪助手",
                desc: "LLM驱动的情绪陪伴与心理分析系统"
              },
              {
                img: "/projects/youthwise.png",
                title: "YouthWiseStack网站",
                desc: "知识博客与内容展示平台"
              }
            ].map((p, i) => (
              <div
                key={i}
                style={styles.projectCard}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow =
                    "0 25px 60px rgba(255,182,193,0.35)";
                  const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                  if (img) img.style.transform = "scale(1.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.06)";
                  const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                  if (img) img.style.transform = "scale(1)";
                }}
              >
                <img src={p.img} style={styles.projectImg} />
                <div style={styles.projectContent}>
                  <b>{p.title}</b>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* AWARDS */}
        <div style={styles.section}>
          <h2 style={styles.title}>Awards</h2>
          <div style={styles.awards}>
            <p>🥈 全国财经创新创业大赛国家级二等奖</p>
            <p>🥇 校赛一等奖</p>
            <p>🥈 挑战杯校级二等奖（队长）</p>
            <p>🥈 数学建模省二等奖</p>
            <p>🥉 红石榴杯铜奖 ×2</p>
          </div>
        </div>

        {/* CONTACT */}
        <div style={styles.section}>
          <h2 style={styles.title}>Contact</h2>
          <p style={styles.contact}>Mob: 18900960622</p>
          <p style={styles.contact}>Email: zhangxuanrui200604@163.com</p>
          <p style={styles.contact}>GitHub: github.com/MissRui1</p>
        </div>

        <p style={styles.footer}>© 2026 Zhang Xuanrui</p>

      </div>
    </main>
  );
}

const styles: any = {

  /* 页面 */
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    fontFamily: "system-ui, -apple-system, sans-serif",
    padding: 40,
    background: "linear-gradient(180deg, #fff 0%, #faf7f9 100%)",
    position: "relative",
    overflow: "hidden",
  },

  /* 🌊 光流层 */
  glowLayer: {
    position: "absolute",
    inset: 0,
    overflow: "hidden",
    zIndex: 0,
  },

  orb1: {
    position: "absolute",
    width: 500,
    height: 500,
    background: "radial-gradient(circle, rgba(255,105,180,0.45), transparent 60%)",
    top: "0px",
    right: "0px",
    filter: "blur(50px)",
    animation: "float1 12s ease-in-out infinite",
},


  orb2: {
    position: "absolute",
    width: 600,
    height: 600,
    background: "radial-gradient(circle, rgba(135,206,250,0.35), transparent 60%)",
    bottom: "-180px",
    right: "0px",
    filter: "blur(60px)",
    animation: "float2 14s ease-in-out infinite",
  },

  orb3: {
    position: "absolute",
    width: 450,
    height: 450,
    background: "radial-gradient(circle, rgba(186,85,211,0.3), transparent 60%)",
    top: "40%",
    left: "0px",
    filter: "blur(70px)",
    animation: "float3 16s ease-in-out infinite",
  },

  /* 内容层 */
  container: {
    maxWidth: 860,
    width: "100%",
    position: "relative",
    zIndex: 2,
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: 24,
    marginBottom: 40,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: "50%",
    objectFit: "cover",
    boxShadow: "0 10px 30px rgba(0,0,0,0.10)",
  },

  name: {
    fontSize: 46,
    margin: 0,
    fontWeight: 600,
  },

  enname: {
    margin: "6px 0",
    color: "#888",
  },

  identity: {
    color: "#c48aa0",
    fontSize: 14,
  },

  section: {
    marginTop: 42,
  },

  title: {
    fontSize: 18,
    marginBottom: 16,
    fontWeight: 700,
  },

  bio: {
    color: "#555",
    fontSize: 16,
    lineHeight: 2,
  },

  infoGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
    fontSize: 14,
    color: "#444",
  },

  skillRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
  },

  skillTag: {
    padding: "8px 14px",
    borderRadius: 18,
    background: "#fff",
    boxShadow:
      "6px 6px 12px rgba(0,0,0,0.06), -2px -2px 6px rgba(255,255,255,0.8)",
    fontSize: 13,
  },

  projectGrid: {
    display: "grid",
    gap: 18,
  },

  projectCard: {
    display: "flex",
    gap: 16,
    background: "#fff",
    borderRadius: 18,
    padding: 14,
    boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
    transition: "all 0.3s ease",
    alignItems: "center",
    cursor: "pointer",
  },

  projectImg: {
    width: 220,
    height: 124,
    objectFit: "cover",
    borderRadius: 12,
    transition: "transform 0.4s ease",
  },

  projectContent: {
    paddingRight: 10,
  },

  awards: {
    color: "#444",
    lineHeight: 2,
    fontSize: 15,
  },

  contact: {
    color: "#444",
    marginBottom: 6,
  },

  footer: {
    marginTop: 60,
    fontSize: 12,
    color: "#aaa",
  },
};
