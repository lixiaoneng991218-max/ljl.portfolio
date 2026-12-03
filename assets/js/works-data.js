/* ============================================================
   作品数据（与展示组件分离，替换素材只改这里）
   ------------------------------------------------------------
   block.type:
     banner  横版大幅（逐张纵向排列）
     grid    规整网格（cols 列；layout:"masonry" 为错落画廊）
     long    长图预览窗口（固定高度，点击看完整）
     single  单张大图（长图 / 落地页）
     figure  单张整幅展示（样机等）
     spread  三折页（正反切换）
     video   视频网格（ratio 9/16 | 16/9）
     articles 文案目录
   ------------------------------------------------------------
   item 字段：
     name  作品名
     meta  个人参与内容 / 说明（可空）
     ratio 占位比例（有 src 时按原图比例，不裁切）
     size  占位标注（仅无素材时显示）
     src   图片路径
     poster 视频封面
     video 视频路径
     body  文章正文（段落数组，仅文案用）
   ============================================================ */

window.WORKS_DATA = {
  order: ["graphic", "motion", "copy"],

  cats: {
    /* ---------------- 平面设计 ---------------- */
    graphic: {
      label: "Graphic Design",
      cn: "平面设计",
      subs: [
        { id: "all", cn: "全部作品" },
        { id: "newmedia", cn: "新媒体视觉设计" },
        { id: "corp", cn: "企业宣传物料" },
        { id: "ecom", cn: "电商视觉设计" }
      ],
      sections: [
        /* 01 新媒体视觉设计 */
        {
          id: "newmedia",
          blocks: [
            {
              type: "grid",
              cols: 4,
              title: "小红书图文封面",
              items: [
                { name: "推荐算法机制大揭秘", meta: "笔记封面", src: "assets/img/works/newmedia/xhs-1.webp" },
                { name: "灵工平台怎么挑", meta: "笔记封面", src: "assets/img/works/newmedia/xhs-2.webp" },
                { name: "平台优势介绍", meta: "笔记封面", src: "assets/img/works/newmedia/xhs-3.webp" },
                { name: "企业核定征收与税率", meta: "笔记封面", src: "assets/img/works/newmedia/xhs-4.webp" }
              ]
            },
            {
              type: "long",
              cols: 2,
              ratio: "3 / 4",
              title: "微信公众号",
              items: [
                { name: "2024 年灵活用工市场将有什么样的变化？", meta: "推文排版", long: true, src: "assets/img/works/newmedia/wechat-1.webp" },
                { name: "为何名企都在用灵活用工", meta: "推文排版", long: true, src: "assets/img/works/newmedia/wechat-2.webp" }
              ]
            }
          ]
        },

        /* 02 企业宣传物料 */
        {
          id: "corp",
          blocks: [
            {
              type: "equalrow",
              title: "节日海报 / 节日通知",
              items: [
                { name: "元宵海报", src: "assets/img/works/corp/festival-1.webp" },
                { name: "元旦海报", src: "assets/img/works/corp/festival-2.webp" },
                { name: "圣诞海报", src: "assets/img/works/corp/festival-3.webp" },
                { name: "中秋放假通知", src: "assets/img/works/corp/festival-4.webp" }
              ]
            },
            {
              type: "long",
              cols: 3,
              ratio: "3 / 4",
              title: "业务宣传海报",
              items: [
                { name: "托管方案", long: true, src: "assets/img/works/corp/biz-1.webp?v=2" },
                { name: "灵活用工税筹", long: true, src: "assets/img/works/corp/biz-2.webp" }
              ]
            },
            {
              type: "spread",
              title: "企业三折页",
              items: [
                { name: "三折页 · 样机", src: "assets/img/works/corp/trifold-mockup.webp" },
                { name: "三折页 · 正面", src: "assets/img/works/corp/trifold-front.webp?v=2" },
                { name: "三折页 · 反面", src: "assets/img/works/corp/trifold-back.webp" }
              ]
            }
          ]
        },

        /* 03 广告创意设计 */
        {
          id: "ad",
          blocks: [
            {
              type: "long",
              cols: 3,
              ratio: "3 / 4",
              title: "营销落地页",
              items: [
                { name: "小红书活动落地页", long: true, src: "assets/img/works/ad/landing-1.webp" }
              ]
            }
          ]
        },

        /* 04 电商视觉设计 */
        {
          id: "ecom",
          blocks: [
            {
              type: "banner",
              title: "店铺装修 Banner",
              items: [
                { name: "产品推荐 · 粉底液", src: "assets/img/works/ecom/banner-1.webp" },
                { name: "圆管粉底 Banner", src: "assets/img/works/ecom/banner-2.webp" },
                { name: "大理石唇釉", src: "assets/img/works/ecom/banner-3.webp" },
                { name: "关注礼 Banner · 越南站", src: "assets/img/works/ecom/banner-4.webp" }
              ]
            },
            {
              type: "grid",
              cols: 3,
              title: "商品主图",
              items: [
                { name: "气垫首图", src: "assets/img/works/ecom/main-1.webp" },
                { name: "气垫 + 粉饼组合", src: "assets/img/works/ecom/main-2.webp" },
                { name: "唇泥主图", src: "assets/img/works/ecom/main-3.webp" },
                { name: "唇泥双支组合", src: "assets/img/works/ecom/main-4.webp" },
                { name: "卸妆膏双个组合", src: "assets/img/works/ecom/main-5.webp" },
                { name: "眼线液笔双支组合", src: "assets/img/works/ecom/main-6.webp" }
              ]
            },
            {
              type: "long",
              cols: 3,
              ratio: "3 / 4",
              title: "商品营销图",
              items: [
                { name: "唇泥 · 粉饼 · 卸妆膏 01", long: true, src: "assets/img/works/ecom/detail-1.webp" },
                { name: "唇泥 · 粉饼 · 卸妆膏 02", long: true, src: "assets/img/works/ecom/detail-2.webp" }
              ]
            }
          ]
        }
      ]
    },

    /* ---------------- 视频作品 ---------------- */
    motion: {
      label: "Motion & Video",
      cn: "视频作品",
      noSide: true,
      groupRow: ["live", "story", "know", "oral"],
      subs: [
        { id: "all", cn: "全部作品" },
        { id: "social", cn: "海外社媒视频" },
        { id: "live", cn: "直播投流视频" },
        { id: "story", cn: "剧情类视频" },
        { id: "know", cn: "知识科普类视频" },
        { id: "oral", cn: "口播类视频" }
      ],
      sections: [
        {
          id: "social",
          blocks: [
            {
              type: "video",
              cols: 4,
              title: "海外社媒视频",
              note: "部分视频由 TikTok 官方账号直接下载，受音频版权限制，个别视频可能没有声音。",
              items: [
                { name: "社媒视频 01", ratio: "9/16", poster: "assets/img/works/video/social-1.jpg", video: "assets/video/works/social-1.mp4" },
                { name: "社媒视频 02", ratio: "9/16", poster: "assets/img/works/video/social-2.jpg", video: "assets/video/works/social-2.mp4" },
                { name: "社媒视频 03", ratio: "9/16", poster: "assets/img/works/video/social-3.jpg", video: "assets/video/works/social-3.mp4" },
                { name: "混剪视频", ratio: "9/16", poster: "assets/img/works/video/social-4.jpg", video: "assets/video/works/social-4.mp4" }
              ]
            }
          ]
        },
        {
          id: "live",
          blocks: [
            {
              type: "video",
              cols: 4,
              title: "直播投流视频",
              items: [
                { name: "投流素材 01", ratio: "9/16", poster: "assets/img/works/video/live-1.jpg", video: "assets/video/works/live-1.mp4" }
              ]
            }
          ]
        },
        {
          id: "story",
          blocks: [
            {
              type: "video",
              cols: 4,
              title: "剧情类视频",
              items: [
                { name: "剧情短片 01", ratio: "9/16", poster: "assets/img/works/video/story-1.jpg", video: "assets/video/works/story-1.mp4" }
              ]
            }
          ]
        },
        {
          id: "know",
          blocks: [
            {
              type: "video",
              cols: 4,
              title: "知识科普类视频",
              items: [
                { name: "科普视频 01", ratio: "9/16", poster: "assets/img/works/video/know-1.jpg", video: "assets/video/works/know-1.mp4" }
              ]
            }
          ]
        },
        {
          id: "oral",
          blocks: [
            {
              type: "video",
              cols: 4,
              title: "口播类视频",
              items: [
                { name: "口播视频 01", ratio: "9/16", poster: "assets/img/works/video/oral-1.jpg", video: "assets/video/works/oral-1.mp4" }
              ]
            }
          ]
        }
      ]
    },

    /* ---------------- 文案创作 ---------------- */
    copy: {
      label: "Writing",
      cn: "文案创作",
      subs: [{ id: "all", cn: "全部作品" }],
      sections: [
        {
          id: "all",
          blocks: [
            {
              type: "articles",
              title: "",
              items: [
                {
                  no: "01", kind: "行业分析",
                  title: "2024 年灵活用工市场将有什么样的变化？",
                  meta: "行业分析文章 · 1427 字",
                  body: [
                  "2024年灵活用工市场将有什么样的变化？",
                  "随着经济的发展，灵活用工模式在中国越来越受欢迎，一方面是因为服务业的发展，许多技术开发、零售、直播、短视频、传媒等行业，都采用灵活用工的方式；另一方面是传统的劳务用工形式成本高，企业税负重，招聘管理难。",
                  "灵活用工是一种非标准化的人力资源配置模式，与传统的标准雇佣形式有所区别，包括劳务派遣、外包、众包、兼职、平台用工、自雇、退休返聘等多种形式。这种模式的特点在于劳动关系、劳动时间和管理方式的灵活性，能够更好地适应市场的变化和企业的需求。",
                  "根据2023年中国灵活用工发展报告显示，目前使用灵活用工的企业当中，超75%的企业采用灵活用工是为了降低成本，还有44.1%的企业采用灵活用工是因为招聘压力大。如果按照国外发达国家30%至40%的企业都在选择灵活用工来说，中国使用灵活用工的企业才占10%，未来还有很大的增长空间。",
                  "预计2024年，中国灵活用工市场规模将突破1.7万亿，未来还有很大的增长空间。",
                  "灵活用工平台可以为工人提供更独立、更灵活的工作方式，让他们更好地平衡工作和生活；对于独立的自由职业者来说，在灵活用工平台的帮助下，他们可以更方便地找到各种类型的用工机会，通过自由选择实现更大的职业发展空间和自身价值。",
                  "2024年灵活用工市场将有什么样的变化？",
                  "01市场规模持续扩大",
                  "根据相关数据显示，目前中国使用灵活用工的企业占比相对较低，但与国外发达国家相比，还有很大的增长空间。预计到 2024 年，中国灵活用工市场规模将突破 1.7 万亿。随着服务业的不断发展，以及企业对成本控制和招聘难度的考虑，越来越多的企业将选择灵活用工模式。",
                  "02技术驱动行业升级",
                  "随着互联网技术的不断进步，灵活用工平台也将不断升级。大数据、人工智能等技术将在灵活用工领域得到更广泛的应用，例如智能匹配、在线签约、远程工作管理等，将进一步提高灵活用工的效率和便捷性。",
                  "03行业细分趋势明显",
                  "不同行业对灵活用工的需求存在差异。未来，灵活用工市场将更加细分，针对不同行业、不同岗位的专业化服务平台将不断涌现。例如，针对互联网行业的技术开发、设计等岗位，以及针对生活服务行业的配送、家政等岗位，都将有专门的灵活用工平台提供服务。",
                  "04政策法规逐步完善",
                  "随着灵活用工市场的不断发展，这种新型的用工模式逐渐引起了政府部门的重视。政府对灵活用工的关注度与日俱增，相关的政策法规也在不断完善和健全。",
                  "政府部门的高度关注和积极推动，将为规范灵活用工市场提供有力的保障。通过制定和完善相关政策法规，政府可以明确灵活用工的定义、规范和标准，为劳动者和企业提供明确的法律依据和保障。",
                  "这有助于消除劳动关系中的不确定性和风险，保障劳动者的合法权益，同时也为企业的合法经营提供了明确的指导。",
                  "05个人职业发展多元化",
                  "对于工人来说，灵活用工为他们提供了更独立、更灵活的工作方式，让他们可以更好地平衡工作和生活。",
                  "同时，灵活用工也为个人提供了更多的职业发展机会，使他们能够接触到不同的行业和项目，积累丰富的经验。对于独立的自由职业者而言，灵活用工平台的发展使他们更容易找到各类工作机会，通过自由选择来实现更大的职业发展空间和自身价值。",
                  "总之，2024 年的灵活用工市场充满机遇和挑战。企业和个人应密切关注市场动态，积极适应变化，充分利用灵活用工的优势，实现共赢发展。灵活用工模式的兴起，不仅是对传统用工模式的补充，更是未来劳动力市场的重要趋势。让我们共同期待一个更加繁荣、多元化的灵活用工时代的到来！"
                ]
                },
                {
                  no: "02", kind: "业务营销",
                  title: "为何华为、美团等各大名企都在用灵活用工？",
                  meta: "业务营销文章 · 1424 字",
                  body: [
                  "为何华为、美团等各大名企都在用灵活用工？解析灵活用工6大工作模式",
                  "在当前的商业环境中，灵活用工已经成为一种趋势。无论是初创企业还是大型企业，都在尝试通过灵活用工来优化人力资源配置，提高运营效率。",
                  "“灵活用工”已不再是一个少见的名词和模式：华为在全球有将近20万的员工，其中不少都采用的是外包形式；滴滴打车一类的快车平台是国内“灵活用工”的标准典型；盒马也正在通过共享员工的模式，租用西贝等餐饮行业员工，实现人力资源灵活流动；美团更是灵活用工大户，在近300万的骑手当中，正式员工的比例仅为几万人。",
                  "上面的名单只是杯水车薪，我国灵活用工行业的大企业名单正快速拉长——京东、饿了么、沃尔玛、星巴克、亚马逊、肯德基、麦当劳等等，开始广泛使用“灵活用工”，使得灵活用工的市场渗透率大大提升。",
                  "灵活用工就是指除直接与用工方签订劳动合同以外的其他所有用工形式，大概可分为六种主要形式：劳务派遣模式、非全日制模式、实习生模式、兼职模式 、返聘退休人员模式和业务外包模式。",
                  "1.劳务派遣模式",
                  "劳务派遣一般在临时性、辅助性或者替代性的工作岗位上实施。劳务派遣用工是补充形式，只能在临时性、辅助性或者替代性的工作岗位上实施。但不少用工单位在各种类型、各种时间长度的工作岗位上都实施了劳务派遣，甚至在其主营业务岗位大量使用劳务派遣工。",
                  "2.非全日制模式",
                  "非全日制模式是指以小时计酬为主，劳动者在同一用人单位一般平均每日工作时间不超过四小时，每周工作时间累计不超过二十四小时的用工形式。近年来，我国非全日制劳动用工形式呈现迅速发展的趋势，特别是在餐饮、超市、家庭保洁、社区服务等领域，用人单位使用的非全日制用工形式越来越多。",
                  "3.实习生模式",
                  "实习生模式一般都指那些还没毕业的在校学生为了获取一定的社会经验，到企业进行工作实践的工作方式。实习生模式一般会持续到学生取得毕业证书为止，在此期间，企业无法为实习生办理人事档案关系和缴纳社保等五险一金。",
                  "4.兼职模式",
                  "对于部分零星、简单以及短期的工作，如：发放传单、超市促销、接听投诉电话等，企业可以选择兼职模式来招聘人员工作。这些工作一般具有临时性的特点，且工作难度较低，一般是较为机械的简单体力活。所以每当有相应需求时企业才发布招聘任务，一旦工作完成后可马上结清兼职者的报酬，双方不存在正式的劳动关系。",
                  "5.退休人员返聘模式",
                  "对于一些科研技术人员，到了法定退休年龄退休下岗后，因为其科研技术经验丰富，所以企业经常会选择返聘回去，继续做科研解决技术难题。一般返聘人员工作时间会相对自由，不再朝九晚六，而是根据自己的时间灵活调整。",
                  "6.业务外包模式",
                  "业务外包是指企业整合利用其外部最优秀的专业化资源，从而达到降低成本、提高效率、充分发挥自身核心竞争力和增强企业对环境的迅速应变能力的一种管理模式。",
                  "从企业用工方式选择的角度，灵活用工本质上是税筹的一种落地方式，是企业优化成本结构的一种具体办法。",
                  "那么，灵活用工会存在什么税务问题呢？",
                  "1. 灵工人员数量庞大，企业发薪、代缴个税手续复杂；2. 部分高薪灵活用工人员，通过“劳务报酬所得”申报个税，税率较高；3. 企业对私结算灵活用工人员佣金，易出现企业无票支出、缺少进项导致税务负担较重的情况；",
                  "以上痛点都可以通过与灵活用工平台合作解决。",
                  "通过灵工平台转换业务模式，灵活用工平台能够为企业提供代发薪的服务，降低企业人力资源成本；同时，代缴员工个税，合规完税，并开具6%的增值税专票，企业能够用于抵扣，大大降低了企业税务负担。"
                ]
                },
                {
                  no: "03", kind: "企业宣传",
                  title: "灵灵招：赋能财税数字经济发展",
                  meta: "企业宣传文章 · 1090 字",
                  body: [
                  "灵灵招：赋能财税数字经济发展，促进企业财税数字化进程",
                  "数字技术的快速发展和不断升级使云计算、大数据、人工智能、物联网、区块链等数字经济相关领域迅速发展壮大，随着数字经济的蓬勃发展，利用数字化技术打造的平台经济正在迅速兴起。",
                  "数字经济内的移动支付、大数据、人工智能等技术的普及和应用，为平台经济提供了强有力的技术支持。数字经济还推动了消费者需求的变革，促进了以用户为中心的服务模式的普及，使平台经济能够更加高效便捷地满足市场需求。",
                  "作为一个在共享经济国家战略指引下发展起来的灵活用工平台，灵灵招平台以服务好共享经济形态下的各类就业人群作为目标，借助大数据、云计算等技术，通过自身搭建的“灵灵招”平台，将政府优惠政策、市场用工需求与人才资源库进行精准匹配，建立覆盖全国多个县市的人力资源共享云基地。",
                  "灵灵招提供灵活用工、薪酬代发、委托代征、招聘外包等一站式企业服务，以一站式灵活用工平台的形式，将企业和自由职业者连接起来。这种灵活性的招聘服务在数字经济时代中尤为重要，它给予企业更多操作空间，赋能企业财税数字化。",
                  "那么，灵灵招平台是如何赋能财税数字经济发展的？",
                  "灵灵招平台的存在使得企业拥有更多的灵活性。通过灵灵招平台，企业雇佣短期或周期性员工的成本相对较低，并可以在生产周期内安排他们的工作。",
                  "同时，灵灵招的一站式财税托管方案也使企业免去了许多繁琐复杂的财务管理工作，真正实现了企业的财税数字化。企业财税数字化在数字经济中尤为重要，正因为数字技术可以帮助企业快速、准确地管理财务和税务，因此在企业监管和纳税方面也有很大的帮助。",
                  "随着企业的业务量增长，财务体系将会变得非常复杂。科技发展带来的数字化工具让企业可以快速、准确地处理财务，构建完善的财务体系。灵灵招这种线上服务可以帮助企业快速获得财务数据，从而更好地管理自己的财务状况。",
                  "同时，灵灵招平台也在促进着自由职业者和灵活就业者的发展。",
                  "通过灵灵招平台创造的灵活就业机会，灵活就业者和自由职业者可以轻松地找到工作。这样的服务不仅能让灵活就业者和自由职业者从事自己喜欢的工作，并且灵活就业者和自由职业者还能因此获得稳定的收入来源。通过这种服务，他们可以拥有更多的工作机会，而不受制于职业的限制，可以在更多的工作环境中探索自己的潜力。",
                  "随着数字技术的繁荣发展，越来越多的企业将选择与像灵灵招这样的数字化平台达成战略合作，从而减轻企业的管理负担，转而将精力集中于企业核心业务的发展。灵灵招这类数字化平台的出现，赋能了财税数字经济的发展，促进了企业财税的数字化进程。",
                  "软文营销：https://www.sohu.com/a/658142932_121491390"
                ]
                },
                {
                  no: "04", kind: "品牌理念",
                  title: "Yrfevces 品牌理念",
                  meta: "品牌理念文案 · 844 字",
                  body: [
                  "中文版（品牌理念）​",
                  "美无定式，我即法则Your Beauty, Your Rules.",
                  "美是一个动词，而非名词。它是你的行为，你的创造，你的态度。我们提供颜料，你来完成创作。你的脸庞，是你的领地，你的宣言，你的艺术现场。在这里，你既是创作者，也是杰作本身。",
                  "美无定式，我即法则。保持锋利，保持真实。",
                  "英文版（Brand Philosophy）​",
                  "Your Beauty, Your Rules.",
                  "Beauty is a verb, not a noun.It's your action, your creation, your attitude.We provide the paint, you complete the masterpiece.Your face is your territory, your statement, your artistic arena.Here, you are both the creator and the masterpiece itself.",
                  "Your beauty, your rules. Stay sharp. Stay authentic.",
                  "越南语版｜VỀ CHÚNG TÔI",
                  "Vẻ đẹp của bạn, quy tắc của bạn.Your Beauty，Your Rules.",
                  "Vẻ đẹp không có khuôn mẫu — bạn chính là định nghĩa của riêng mình.Vẻ đẹp là hành động, sáng tạo và thái độ sống.Chúng tôi mang đến sắc màu, còn bạn chính là nghệ sĩ.Gương mặt bạn là bức tranh, tuyên ngôn và sân khấu của bản thân.",
                  "Hãy luôn sắc sảo — chân thật — tự tin tỏa sáng."
                ]
                }
              ]
            }
          ]
        }
      ]
    }
  }
};
