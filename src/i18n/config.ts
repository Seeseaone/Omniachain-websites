import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { productDetailsEn, productDetailsZh } from './productDetails';

const resources = {
  en: {
    translation: {
      // Navigation
      nav: {
        home: "Home",
        products: "Products",
        about: "About Us",
        contact: "Contact",
        getStarted: "Get Started"
      },
      // Hero Section
      hero: {
        badge: "Next Generation Web3 Infrastructure",
        title1: "Building the Future",
        title2: "Decentralized Ecosystem",
        description: "From instant messaging to wallets, from chain games to NFT trading, we provide complete Web3 solutions to help you explore the infinite possibilities of the blockchain world",
        explore: "Explore Products",
        docs: "View Docs",
        stats: {
          users: "Users",
          volume: "Daily Volume",
          chains: "Supported Chains",
          dapps: "DApps"
        }
      },
      products: {
        title: "Our",
        titleHighlight: "Product Matrix",
        subtitle: "Building a complete Web3 ecosystem, providing one-stop blockchain services for users",
        imWallet: {
          title: "IM+Wallet",
          description: "All-in-one social platform integrating instant messaging, channels, moments, meeting rooms, DApp browser and wallet",
          features: [
            "Instant messaging and channels",
            "Social moments",
            "Video meeting rooms",
            "DApp browser",
            "Personal wallet management",
            "Listed on Apple App Store"
          ]
        },
        gaming: {
          title: "Chain Gaming Platform",
          description: "Blockchain gaming platform in DApp form, providing deposit/withdrawal and game trial functions",
          features: [
            "DApp application format",
            "Convenient deposit/withdrawal",
            "Free game trials",
            "On-chain asset management",
            "Multiple popular games",
            "Fair and transparent mechanism"
          ]
        },
        prediction: {
          title: "Prediction Market Platform",
          description: "Decentralized prediction market, supporting market creation and event trading",
          features: [
            "DApp application format",
            "Free market creation",
            "Event prediction trading",
            "Smart contract escrow",
            "Real-time settlement",
            "Transparent and fair"
          ]
        },
        bridge: {
          title: "Cross-Chain Bridge",
          description: "Safe and efficient multi-chain asset cross-chain solution",
          features: [
            "Multi-chain interconnection",
            "Fast cross-chain",
            "Low fees",
            "High security",
            "Support mainstream assets",
            "Real-time monitoring"
          ]
        },
        btcWallet: {
          title: "BTC Multi-Sig Wallet",
          description: "Enterprise-level Bitcoin multi-signature wallet solution",
          features: [
            "Multi-signature protection",
            "Enterprise-level security",
            "Flexible permission management",
            "Cold/hot wallet separation",
            "Audit trail",
            "Hardware wallet support"
          ]
        },
        launchpad: {
          title: "LaunchPad Platform",
          description: "Premium project token issuance platform, helping innovative projects launch",
          features: [
            "Project screening mechanism",
            "Fair issuance",
            "Staking priority",
            "Lock-up mechanism",
            "Community governance",
            "Transparent process"
          ]
        },
        nft: {
          title: "NFT Marketplace",
          description: "Decentralized NFT trading platform, supporting creation, trading and display",
          features: [
            "NFT minting",
            "Secondary market trading",
            "Auction function",
            "Royalty distribution",
            "Multi-format support",
            "Community showcase"
          ]
        },
        rwa: {
          title: "RWA Exchange",
          description: "Real-world asset tokenization trading platform",
          features: [
            "Asset tokenization",
            "Compliant trading",
            "Liquidity pools",
            "Asset custody",
            "Yield distribution",
            "Risk control system"
          ]
        },
        evm: {
          title: "EVM Public Chain",
          description: "Ethereum-compatible high-performance public chain infrastructure",
          features: [
            "Fully EVM compatible",
            "High TPS performance",
            "Low gas fees",
            "Developer-friendly",
            "Cross-chain interoperability",
            "Decentralized governance"
          ]
        },
        buttons: {
          experience: "Experience",
          learnMore: "Learn More"
        }
      },
      // Footer
      footer: {
        description: "Building a decentralized ecosystem for the future, providing secure and efficient Web3 infrastructure services for global users.",
        product: "Products",
        resources: "Resources",
        company: "Company",
        legal: "Legal",
        newsletter: {
          title: "Subscribe to Our Newsletter",
          description: "Get the latest product updates and industry insights",
          placeholder: "Enter your email",
          button: "Subscribe"
        },
        copyright: "© 2026 OmniaChain. All rights reserved.",
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        cookies: "Cookie Settings",
        productLinks: {
          imWallet: "IM+Wallet",
          gaming: "Chain Gaming Platform",
          prediction: "Prediction Market",
          bridge: "Cross-Chain Bridge",
          launchpad: "LaunchPad"
        },
        resourceLinks: {
          docs: "Documentation",
          api: "API",
          whitepaper: "Whitepaper",
          roadmap: "Roadmap",
          help: "Help Center"
        },
        companyLinks: {
          about: "About Us",
          team: "Team",
          careers: "Careers",
          partners: "Partners",
          news: "News"
        },
        legalLinks: {
          terms: "Terms of Service",
          privacy: "Privacy Policy",
          disclaimer: "Disclaimer",
          compliance: "Compliance",
          cookies: "Cookie Policy"
        }
      },
      // Coming Soon Modal
      comingSoon: {
        title: "Coming Soon",
        message: "This product is under development and will be launched soon. Stay tuned!",
        button: "Got it"
      },
      // Product Details
      productDetails: productDetailsEn
    }
  },
  zh: {
    translation: {
      nav: {
        home: "首页",
        products: "产品",
        about: "关于我们",
        contact: "联系我们",
        getStarted: "开始使用"
      },
      hero: {
        badge: "下一代Web3基础设施",
        title1: "构建未来的",
        title2: "去中心化生态系统",
        description: "从即时通讯到钱包，从链游到NFT交易，我们提供完整的Web3解决方案，助力您探索区块链世界的无限可能",
        explore: "探索产品",
        docs: "查看文档",
        stats: {
          users: "用户数量",
          volume: "日交易量",
          chains: "支持链",
          dapps: "DApp数量"
        }
      },
      products: {
        title: "我们的",
        titleHighlight: "产品矩阵",
        subtitle: "打造完整的Web3生态系统，为用户提供一站式区块链服务",
        imWallet: {
          title: "IM+钱包",
          description: "集成即时通讯、频道、朋友圈、会议室、DApp浏览器和钱包的全方位社交平台",
          features: [
            "即时通讯和频道",
            "朋友圈社交",
            "视频会议室",
            "DApp浏览器",
            "个人钱包管理",
            "已上架苹果应用商店"
          ]
        },
        gaming: {
          title: "链游平台",
          description: "DApp形式的区块链游戏平台，提供充值提现和游戏试玩功能",
          features: [
            "DApp应用形式",
            "便捷充值提现",
            "免费游戏试玩",
            "链上资产管理",
            "多款热门游戏",
            "公平透明机制"
          ]
        },
        prediction: {
          title: "预测市场平台",
          description: "去中心化的预测市场，支持盘口创建和事件交易",
          features: [
            "DApp应用形式",
            "自由创建盘口",
            "事件预测交易",
            "智能合约托管",
            "实时结算",
            "透明公正"
          ]
        },
        bridge: {
          title: "跨链桥",
          description: "安全高效的多链资产跨链解决方案",
          features: [
            "多链互通",
            "快速跨链",
            "低手续费",
            "高安全性",
            "支持主流资产",
            "实时监控"
          ]
        },
        btcWallet: {
          title: "BTC多签钱包",
          description: "企业级比特币多重签名钱包解决方案",
          features: [
            "多重签名保护",
            "企业级安全",
            "灵活权限管理",
            "冷热钱包分离",
            "审计追踪",
            "硬件钱包支持"
          ]
        },
        launchpad: {
          title: "LaunchPad平台",
          description: "优质项目代币发行平台，助力创新项目启动",
          features: [
            "项目筛选机制",
            "公平发行",
            "质押优先",
            "锁仓机制",
            "社区治理",
            "透明流程"
          ]
        },
        nft: {
          title: "NFT交易市场",
          description: "去中心化的NFT交易平台，支持创作、交易和展示",
          features: [
            "NFT铸造",
            "二级市场交易",
            "拍卖功能",
            "版税分成",
            "多格式支持",
            "社区展示"
          ]
        },
        rwa: {
          title: "RWA交易所",
          description: "现实世界资产代币化交易平台",
          features: [
            "资产代币化",
            "合规交易",
            "流动性池",
            "资产托管",
            "收益分配",
            "风控体系"
          ]
        },
        evm: {
          title: "EVM公链",
          description: "兼容以太坊的高性能公链基础设施",
          features: [
            "EVM完全兼容",
            "高TPS性能",
            "低Gas费用",
            "开发者友好",
            "跨链互操作",
            "去中心化治理"
          ]
        },
        buttons: {
          experience: "体验产品",
          learnMore: "了解更多"
        }
      },
      footer: {
        description: "构建未来的去中心化生态系统，为全球用户提供安全、高效的Web3基础设施服务。",
        product: "产品",
        resources: "资源",
        company: "公司",
        legal: "法律",
        newsletter: {
          title: "订阅我们的新闻",
          description: "获取最新的产品更新和行业资讯",
          placeholder: "输入您的邮箱",
          button: "订阅"
        },
        copyright: "© 2026 OmniaChain. 保留所有权利。",
        privacy: "隐私政策",
        terms: "服务条款",
        cookies: "Cookie设置",
        productLinks: {
          imWallet: "IM+钱包",
          gaming: "链游平台",
          prediction: "预测市场",
          bridge: "跨链桥",
          launchpad: "LaunchPad"
        },
        resourceLinks: {
          docs: "开发文档",
          api: "API接口",
          whitepaper: "白皮书",
          roadmap: "路线图",
          help: "帮助中心"
        },
        companyLinks: {
          about: "关于我们",
          team: "团队介绍",
          careers: "加入我们",
          partners: "合作伙伴",
          news: "新闻动态"
        },
        legalLinks: {
          terms: "服务条款",
          privacy: "隐私政策",
          disclaimer: "免责声明",
          compliance: "合规声明",
          cookies: "Cookie政策"
        }
      },
      comingSoon: {
        title: "即将推出",
        message: "该产品正在开发中，即将上线。敬请期待！",
        button: "知道了"
      },
      // Product Details
      productDetails: productDetailsZh
    }
  },
  ja: {
    translation: {
      nav: {
        home: "ホーム",
        products: "製品",
        about: "会社概要",
        contact: "お問い合わせ",
        getStarted: "始める"
      },
      hero: {
        badge: "次世代Web3インフラストラクチャ",
        title1: "未来を構築する",
        title2: "分散型エコシステム",
        description: "インスタントメッセージングからウォレット、チェーンゲームからNFT取引まで、完全なWeb3ソリューションを提供し、ブロックチェーンの無限の可能性を探索します",
        explore: "製品を探す",
        docs: "ドキュメント",
        stats: {
          users: "ユーザー数",
          volume: "日次取引高",
          chains: "対応チェーン",
          dapps: "DApp数"
        }
      },
      products: {
        title: "私たちの",
        titleHighlight: "製品マトリックス",
        subtitle: "完全なWeb3エコシステムを構築し、ユーザーにワンストップのブロックチェーンサービスを提供",
        imWallet: {
          title: "IM+ウォレット",
          description: "インスタントメッセージング、チャンネル、モーメント、会議室、DAppブラウザ、ウォレットを統合した総合ソーシャルプラットフォーム",
          features: [
            "インスタントメッセージングとチャンネル",
            "ソーシャルモーメント",
            "ビデオ会議室",
            "DAppブラウザ",
            "個人ウォレット管理",
            "Apple App Storeに掲載"
          ]
        },
        gaming: {
          title: "チェーンゲームプラットフォーム",
          description: "DApp形式のブロックチェーンゲームプラットフォーム、入出金とゲーム試遊機能を提供",
          features: [
            "DAppアプリケーション形式",
            "便利な入出金",
            "無料ゲーム試遊",
            "オンチェーン資産管理",
            "複数の人気ゲーム",
            "公平で透明なメカニズム"
          ]
        },
        prediction: {
          title: "予測市場プラットフォーム",
          description: "分散型予測市場、マーケット作成とイベント取引をサポート",
          features: [
            "DAppアプリケーション形式",
            "自由なマーケット作成",
            "イベント予測取引",
            "スマートコントラクトエスクロー",
            "リアルタイム決済",
            "透明で公正"
          ]
        },
        bridge: {
          title: "クロスチェーンブリッジ",
          description: "安全で効率的なマルチチェーン資産クロスチェーンソリューション",
          features: [
            "マルチチェーン相互接続",
            "高速クロスチェーン",
            "低手数料",
            "高セキュリティ",
            "主流資産サポート",
            "リアルタイム監視"
          ]
        },
        btcWallet: {
          title: "BTCマルチシグウォレット",
          description: "エンタープライズグレードのビットコインマルチシグネチャウォレットソリューション",
          features: [
            "マルチシグネチャ保護",
            "エンタープライズグレードセキュリティ",
            "柔軟な権限管理",
            "コールド/ホットウォレット分離",
            "監査証跡",
            "ハードウェアウォレットサポート"
          ]
        },
        launchpad: {
          title: "LaunchPadプラットフォーム",
          description: "プレミアムプロジェクトトークン発行プラットフォーム、革新的プロジェクトの立ち上げを支援",
          features: [
            "プロジェクトスクリーニングメカニズム",
            "公平な発行",
            "ステーキング優先",
            "ロックアップメカニズム",
            "コミュニティガバナンス",
            "透明なプロセス"
          ]
        },
        nft: {
          title: "NFTマーケットプレイス",
          description: "分散型NFT取引プラットフォーム、作成、取引、展示をサポート",
          features: [
            "NFTミント",
            "二次市場取引",
            "オークション機能",
            "ロイヤリティ分配",
            "マルチフォーマットサポート",
            "コミュニティショーケース"
          ]
        },
        rwa: {
          title: "RWA取引所",
          description: "実世界資産トークン化取引プラットフォーム",
          features: [
            "資産トークン化",
            "コンプライアンス取引",
            "流動性プール",
            "資産カストディ",
            "収益分配",
            "リスク管理システム"
          ]
        },
        evm: {
          title: "EVMパブリックチェーン",
          description: "イーサリアム互換の高性能パブリックチェーンインフラストラクチャ",
          features: [
            "完全EVM互換",
            "高TPS性能",
            "低ガス料金",
            "開発者フレンドリー",
            "クロスチェーン相互運用",
            "分散型ガバナンス"
          ]
        },
        buttons: {
          experience: "体験する",
          learnMore: "詳細を見る"
        }
      },
      footer: {
        description: "未来の分散型エコシステムを構築し、グローバルユーザーに安全で効率的なWeb3インフラストラクチャサービスを提供します。",
        product: "製品",
        resources: "リソース",
        company: "会社",
        legal: "法的",
        newsletter: {
          title: "ニュースレターを購読",
          description: "最新の製品アップデートと業界インサイトを入手",
          placeholder: "メールアドレスを入力",
          button: "購読"
        },
        copyright: "© 2026 OmniaChain. 全著作権所有。",
        privacy: "プライバシーポリシー",
        terms: "利用規約",
        cookies: "Cookie設定",
        productLinks: {
          imWallet: "IM+ウォレット",
          gaming: "チェーンゲームプラットフォーム",
          prediction: "予測市場",
          bridge: "クロスチェーンブリッジ",
          launchpad: "LaunchPad"
        },
        resourceLinks: {
          docs: "ドキュメント",
          api: "API",
          whitepaper: "ホワイトペーパー",
          roadmap: "ロードマップ",
          help: "ヘルプセンター"
        },
        companyLinks: {
          about: "会社概要",
          team: "チーム",
          careers: "採用情報",
          partners: "パートナー",
          news: "ニュース"
        },
        legalLinks: {
          terms: "利用規約",
          privacy: "プライバシーポリシー",
          disclaimer: "免責事項",
          compliance: "コンプライアンス",
          cookies: "Cookieポリシー"
        }
      },
      comingSoon: {
        title: "近日公開",
        message: "この製品は開発中で、まもなくリリースされます。お楽しみに！",
        button: "了解"
      },
      // Product Details (using English for now)
      productDetails: productDetailsEn
    }
  },
  ko: {
    translation: {
      nav: {
        home: "홈",
        products: "제품",
        about: "회사 소개",
        contact: "문의하기",
        getStarted: "시작하기"
      },
      hero: {
        badge: "차세대 Web3 인프라",
        title1: "미래를 구축하는",
        title2: "탈중앙화 생태계",
        description: "인스턴트 메시징부터 지갑, 체인 게임부터 NFT 거래까지, 완벽한 Web3 솔루션을 제공하여 블록체인 세계의 무한한 가능성을 탐색합니다",
        explore: "제품 탐색",
        docs: "문서 보기",
        stats: {
          users: "사용자 수",
          volume: "일일 거래량",
          chains: "지원 체인",
          dapps: "DApp 수"
        }
      },
      products: {
        title: "우리의",
        titleHighlight: "제품 매트릭스",
        subtitle: "완벽한 Web3 생태계를 구축하여 사용자에게 원스톱 블록체인 서비스 제공",
        imWallet: {
          title: "IM+지갑",
          description: "인스턴트 메시징, 채널, 모멘트, 회의실, DApp 브라우저 및 지갑을 통합한 종합 소셜 플랫폼",
          features: [
            "인스턴트 메시징 및 채널",
            "소셜 모멘트",
            "비디오 회의실",
            "DApp 브라우저",
            "개인 지갑 관리",
            "Apple App Store 출시"
          ]
        },
        gaming: {
          title: "체인 게임 플랫폼",
          description: "DApp 형태의 블록체인 게임 플랫폼, 입출금 및 게임 체험 기능 제공",
          features: [
            "DApp 애플리케이션 형식",
            "편리한 입출금",
            "무료 게임 체험",
            "온체인 자산 관리",
            "다양한 인기 게임",
            "공정하고 투명한 메커니즘"
          ]
        },
        prediction: {
          title: "예측 시장 플랫폼",
          description: "탈중앙화 예측 시장, 마켓 생성 및 이벤트 거래 지원",
          features: [
            "DApp 애플리케이션 형식",
            "자유로운 마켓 생성",
            "이벤트 예측 거래",
            "스마트 계약 에스크로",
            "실시간 정산",
            "투명하고 공정"
          ]
        },
        bridge: {
          title: "크로스체인 브리지",
          description: "안전하고 효율적인 멀티체인 자산 크로스체인 솔루션",
          features: [
            "멀티체인 상호 연결",
            "빠른 크로스체인",
            "낮은 수수료",
            "높은 보안",
            "주요 자산 지원",
            "실시간 모니터링"
          ]
        },
        btcWallet: {
          title: "BTC 다중서명 지갑",
          description: "엔터프라이즈급 비트코인 다중 서명 지갑 솔루션",
          features: [
            "다중 서명 보호",
            "엔터프라이즈급 보안",
            "유연한 권한 관리",
            "콜드/핫 지갑 분리",
            "감사 추적",
            "하드웨어 지갑 지원"
          ]
        },
        launchpad: {
          title: "LaunchPad 플랫폼",
          description: "프리미엄 프로젝트 토큰 발행 플랫폼, 혁신적인 프로젝트 출시 지원",
          features: [
            "프로젝트 선별 메커니즘",
            "공정한 발행",
            "스테이킹 우선권",
            "락업 메커니즘",
            "커뮤니티 거버넌스",
            "투명한 프로세스"
          ]
        },
        nft: {
          title: "NFT 마켓플레이스",
          description: "탈중앙화 NFT 거래 플랫폼, 생성, 거래 및 전시 지원",
          features: [
            "NFT 민팅",
            "2차 시장 거래",
            "경매 기능",
            "로열티 배분",
            "다중 형식 지원",
            "커뮤니티 쇼케이스"
          ]
        },
        rwa: {
          title: "RWA 거래소",
          description: "실물 자산 토큰화 거래 플랫폼",
          features: [
            "자산 토큰화",
            "규정 준수 거래",
            "유동성 풀",
            "자산 보관",
            "수익 분배",
            "리스크 관리 시스템"
          ]
        },
        evm: {
          title: "EVM 퍼블릭 체인",
          description: "이더리움 호환 고성능 퍼블릭 체인 인프라",
          features: [
            "완전한 EVM 호환",
            "높은 TPS 성능",
            "낮은 가스 수수료",
            "개발자 친화적",
            "크로스체인 상호 운용성",
            "탈중앙화 거버넌스"
          ]
        },
        buttons: {
          experience: "체험하기",
          learnMore: "자세히 보기"
        }
      },
      footer: {
        description: "미래의 탈중앙화 생태계를 구축하여 전 세계 사용자에게 안전하고 효율적인 Web3 인프라 서비스를 제공합니다.",
        product: "제품",
        resources: "리소스",
        company: "회사",
        legal: "법률",
        newsletter: {
          title: "뉴스레터 구독",
          description: "최신 제품 업데이트 및 업계 인사이트 받기",
          placeholder: "이메일 주소 입력",
          button: "구독"
        },
        copyright: "© 2026 OmniaChain. 모든 권리 보유.",
        privacy: "개인정보 처리방침",
        terms: "서비스 약관",
        cookies: "쿠키 설정",
        productLinks: {
          imWallet: "IM+지갑",
          gaming: "체인 게임 플랫폼",
          prediction: "예측 시장",
          bridge: "크로스체인 브리지",
          launchpad: "LaunchPad"
        },
        resourceLinks: {
          docs: "문서",
          api: "API",
          whitepaper: "백서",
          roadmap: "로드맵",
          help: "도움말 센터"
        },
        companyLinks: {
          about: "회사 소개",
          team: "팀",
          careers: "채용",
          partners: "파트너",
          news: "뉴스"
        },
        legalLinks: {
          terms: "서비스 약관",
          privacy: "개인정보 처리방침",
          disclaimer: "면책 조항",
          compliance: "규정 준수",
          cookies: "쿠키 정책"
        }
      },
      comingSoon: {
        title: "출시 예정",
        message: "이 제품은 개발 중이며 곧 출시될 예정입니다. 기대해 주세요!",
        button: "확인"
      },
      // Product Details (using English for now)
      productDetails: productDetailsEn
    }
  },
  vi: {
    translation: {
      nav: {
        home: "Trang chủ",
        products: "Sản phẩm",
        about: "Về chúng tôi",
        contact: "Liên hệ",
        getStarted: "Bắt đầu"
      },
      hero: {
        badge: "Cơ sở hạ tầng Web3 thế hệ tiếp theo",
        title1: "Xây dựng tương lai",
        title2: "Hệ sinh thái phi tập trung",
        description: "Từ nhắn tin tức thời đến ví, từ trò chơi chuỗi đến giao dịch NFT, chúng tôi cung cấp giải pháp Web3 hoàn chỉnh, giúp bạn khám phá khả năng vô hạn của thế giới blockchain",
        explore: "Khám phá sản phẩm",
        docs: "Xem tài liệu",
        stats: {
          users: "Người dùng",
          volume: "Khối lượng hàng ngày",
          chains: "Chuỗi được hỗ trợ",
          dapps: "Số lượng DApp"
        }
      },
      products: {
        title: "Ma trận",
        titleHighlight: "Sản phẩm của chúng tôi",
        subtitle: "Xây dựng hệ sinh thái Web3 hoàn chỉnh, cung cấp dịch vụ blockchain một cửa cho người dùng",
        imWallet: {
          title: "IM+Ví",
          description: "Nền tảng xã hội tích hợp nhắn tin tức thời, kênh, khoảnh khắc, phòng họp, trình duyệt DApp và ví",
          features: [
            "Nhắn tin tức thời và kênh",
            "Khoảnh khắc xã hội",
            "Phòng họp video",
            "Trình duyệt DApp",
            "Quản lý ví cá nhân",
            "Đã có trên Apple App Store"
          ]
        },
        gaming: {
          title: "Nền tảng Game Chuỗi",
          description: "Nền tảng trò chơi blockchain dạng DApp, cung cấp chức năng nạp/rút tiền và chơi thử",
          features: [
            "Định dạng ứng dụng DApp",
            "Nạp/rút tiền thuận tiện",
            "Chơi thử miễn phí",
            "Quản lý tài sản trên chuỗi",
            "Nhiều trò chơi phổ biến",
            "Cơ chế công bằng và minh bạch"
          ]
        },
        prediction: {
          title: "Nền tảng Thị trường Dự đoán",
          description: "Thị trường dự đoán phi tập trung, hỗ trợ tạo thị trường và giao dịch sự kiện",
          features: [
            "Định dạng ứng dụng DApp",
            "Tạo thị trường tự do",
            "Giao dịch dự đoán sự kiện",
            "Ký quỹ hợp đồng thông minh",
            "Thanh toán thời gian thực",
            "Minh bạch và công bằng"
          ]
        },
        bridge: {
          title: "Cầu nối Chuỗi chéo",
          description: "Giải pháp chuỗi chéo tài sản đa chuỗi an toàn và hiệu quả",
          features: [
            "Kết nối đa chuỗi",
            "Chuỗi chéo nhanh",
            "Phí thấp",
            "Bảo mật cao",
            "Hỗ trợ tài sản chính",
            "Giám sát thời gian thực"
          ]
        },
        btcWallet: {
          title: "Ví đa chữ ký BTC",
          description: "Giải pháp ví Bitcoin đa chữ ký cấp doanh nghiệp",
          features: [
            "Bảo vệ đa chữ ký",
            "Bảo mật cấp doanh nghiệp",
            "Quản lý quyền linh hoạt",
            "Tách ví lạnh/nóng",
            "Theo dõi kiểm toán",
            "Hỗ trợ ví phần cứng"
          ]
        },
        launchpad: {
          title: "Nền tảng LaunchPad",
          description: "Nền tảng phát hành token dự án cao cấp, hỗ trợ khởi động dự án sáng tạo",
          features: [
            "Cơ chế sàng lọc dự án",
            "Phát hành công bằng",
            "Ưu tiên stake",
            "Cơ chế khóa",
            "Quản trị cộng đồng",
            "Quy trình minh bạch"
          ]
        },
        nft: {
          title: "Chợ NFT",
          description: "Nền tảng giao dịch NFT phi tập trung, hỗ trợ tạo, giao dịch và trưng bày",
          features: [
            "Đúc NFT",
            "Giao dịch thị trường thứ cấp",
            "Chức năng đấu giá",
            "Phân phối tiền bản quyền",
            "Hỗ trợ đa định dạng",
            "Giới thiệu cộng đồng"
          ]
        },
        rwa: {
          title: "Sàn giao dịch RWA",
          description: "Nền tảng giao dịch token hóa tài sản thế giới thực",
          features: [
            "Token hóa tài sản",
            "Giao dịch tuân thủ",
            "Bể thanh khoản",
            "Lưu ký tài sản",
            "Phân phối lợi nhuận",
            "Hệ thống kiểm soát rủi ro"
          ]
        },
        evm: {
          title: "Chuỗi công khai EVM",
          description: "Cơ sở hạ tầng chuỗi công khai hiệu suất cao tương thích Ethereum",
          features: [
            "Hoàn toàn tương thích EVM",
            "Hiệu suất TPS cao",
            "Phí gas thấp",
            "Thân thiện với nhà phát triển",
            "Khả năng tương tác chuỗi chéo",
            "Quản trị phi tập trung"
          ]
        },
        buttons: {
          experience: "Trải nghiệm",
          learnMore: "Tìm hiểu thêm"
        }
      },
      footer: {
        description: "Xây dựng hệ sinh thái phi tập trung cho tương lai, cung cấp dịch vụ cơ sở hạ tầng Web3 an toàn và hiệu quả cho người dùng toàn cầu.",
        product: "Sản phẩm",
        resources: "Tài nguyên",
        company: "Công ty",
        legal: "Pháp lý",
        newsletter: {
          title: "Đăng ký nhận bản tin",
          description: "Nhận cập nhật sản phẩm và thông tin ngành mới nhất",
          placeholder: "Nhập email của bạn",
          button: "Đăng ký"
        },
        copyright: "© 2026 OmniaChain. Đã đăng ký bản quyền.",
        privacy: "Chính sách bảo mật",
        terms: "Điều khoản dịch vụ",
        cookies: "Cài đặt Cookie",
        productLinks: {
          imWallet: "IM+Ví",
          gaming: "Nền tảng Game Chuỗi",
          prediction: "Thị trường Dự đoán",
          bridge: "Cầu nối Chuỗi chéo",
          launchpad: "LaunchPad"
        },
        resourceLinks: {
          docs: "Tài liệu",
          api: "API",
          whitepaper: "Sách trắng",
          roadmap: "Lộ trình",
          help: "Trung tâm trợ giúp"
        },
        companyLinks: {
          about: "Về chúng tôi",
          team: "Đội ngũ",
          careers: "Tuyển dụng",
          partners: "Đối tác",
          news: "Tin tức"
        },
        legalLinks: {
          terms: "Điều khoản dịch vụ",
          privacy: "Chính sách bảo mật",
          disclaimer: "Tuyên bố miễn trừ trách nhiệm",
          compliance: "Tuân thủ",
          cookies: "Chính sách Cookie"
        }
      },
      comingSoon: {
        title: "Sắp ra mắt",
        message: "Sản phẩm này đang được phát triển và sẽ sớm ra mắt. Hãy đón chờ!",
        button: "Đã hiểu"
      },
      // Product Details (using English for now)
      productDetails: productDetailsEn
    }
  },
  ru: {
    translation: {
      nav: {
        home: "Главная",
        products: "Продукты",
        about: "О нас",
        contact: "Контакты",
        getStarted: "Начать"
      },
      hero: {
        badge: "Инфраструктура Web3 нового поколения",
        title1: "Строим будущее",
        title2: "Децентрализованная экосистема",
        description: "От мгновенных сообщений до кошельков, от блокчейн-игр до торговли NFT, мы предоставляем полное решение Web3, помогая вам исследовать безграничные возможности мира блокчейна",
        explore: "Изучить продукты",
        docs: "Документация",
        stats: {
          users: "Пользователи",
          volume: "Дневной объем",
          chains: "Поддерживаемые сети",
          dapps: "Количество DApp"
        }
      },
      products: {
        title: "Наша",
        titleHighlight: "Продуктовая матрица",
        subtitle: "Создание полной экосистемы Web3, предоставление комплексных блокчейн-услуг для пользователей",
        imWallet: {
          title: "IM+Кошелек",
          description: "Универсальная социальная платформа, интегрирующая мгновенные сообщения, каналы, моменты, переговорные комнаты, браузер DApp и кошелек",
          features: [
            "Мгновенные сообщения и каналы",
            "Социальные моменты",
            "Видеоконференции",
            "Браузер DApp",
            "Управление личным кошельком",
            "Доступно в Apple App Store"
          ]
        },
        gaming: {
          title: "Игровая платформа",
          description: "Игровая блокчейн-платформа в формате DApp, предоставляющая функции пополнения/вывода и пробной игры",
          features: [
            "Формат приложения DApp",
            "Удобное пополнение/вывод",
            "Бесплатная пробная игра",
            "Управление активами в сети",
            "Множество популярных игр",
            "Честный и прозрачный механизм"
          ]
        },
        prediction: {
          title: "Платформа рынка прогнозов",
          description: "Децентрализованный рынок прогнозов, поддерживающий создание рынков и торговлю событиями",
          features: [
            "Формат приложения DApp",
            "Свободное создание рынков",
            "Торговля прогнозами событий",
            "Эскроу смарт-контрактов",
            "Расчет в реальном времени",
            "Прозрачно и справедливо"
          ]
        },
        bridge: {
          title: "Кросс-чейн мост",
          description: "Безопасное и эффективное решение для кросс-чейн активов",
          features: [
            "Мультичейн взаимосвязь",
            "Быстрый кросс-чейн",
            "Низкие комиссии",
            "Высокая безопасность",
            "Поддержка основных активов",
            "Мониторинг в реальном времени"
          ]
        },
        btcWallet: {
          title: "Мультиподпись BTC кошелек",
          description: "Корпоративное решение Bitcoin мультиподпись кошелька",
          features: [
            "Защита мультиподписью",
            "Корпоративная безопасность",
            "Гибкое управление правами",
            "Разделение холодных/горячих кошельков",
            "Аудиторский след",
            "Поддержка аппаратных кошельков"
          ]
        },
        launchpad: {
          title: "Платформа LaunchPad",
          description: "Премиальная платформа выпуска токенов проектов, помогающая запускать инновационные проекты",
          features: [
            "Механизм отбора проектов",
            "Справедливый выпуск",
            "Приоритет стейкинга",
            "Механизм блокировки",
            "Управление сообществом",
            "Прозрачный процесс"
          ]
        },
        nft: {
          title: "NFT маркетплейс",
          description: "Децентрализованная торговая платформа NFT, поддерживающая создание, торговлю и показ",
          features: [
            "Минтинг NFT",
            "Торговля на вторичном рынке",
            "Функция аукциона",
            "Распределение роялти",
            "Поддержка множественных форматов",
            "Витрина сообщества"
          ]
        },
        rwa: {
          title: "Биржа RWA",
          description: "Платформа торговли токенизированными активами реального мира",
          features: [
            "Токенизация активов",
            "Соответствующая торговля",
            "Пулы ликвидности",
            "Хранение активов",
            "Распределение доходов",
            "Система контроля рисков"
          ]
        },
        evm: {
          title: "Публичная сеть EVM",
          description: "Высокопроизводительная публичная сеть, совместимая с Ethereum",
          features: [
            "Полная совместимость с EVM",
            "Высокая производительность TPS",
            "Низкие комиссии за газ",
            "Дружелюбна к разработчикам",
            "Кросс-чейн взаимодействие",
            "Децентрализованное управление"
          ]
        },
        buttons: {
          experience: "Попробовать",
          learnMore: "Узнать больше"
        }
      },
      footer: {
        description: "Создание децентрализованной экосистемы будущего, предоставление безопасных и эффективных услуг инфраструктуры Web3 для глобальных пользователей.",
        product: "Продукты",
        resources: "Ресурсы",
        company: "Компания",
        legal: "Юридическая информация",
        newsletter: {
          title: "Подписаться на рассылку",
          description: "Получайте последние обновления продуктов и отраслевую информацию",
          placeholder: "Введите ваш email",
          button: "Подписаться"
        },
        copyright: "© 2026 OmniaChain. Все права защищены.",
        privacy: "Политика конфиденциальности",
        terms: "Условия использования",
        cookies: "Настройки Cookie",
        productLinks: {
          imWallet: "IM+Кошелек",
          gaming: "Игровая платформа",
          prediction: "Рынок прогнозов",
          bridge: "Кросс-чейн мост",
          launchpad: "LaunchPad"
        },
        resourceLinks: {
          docs: "Документация",
          api: "API",
          whitepaper: "Whitepaper",
          roadmap: "Дорожная карта",
          help: "Центр помощи"
        },
        companyLinks: {
          about: "О нас",
          team: "Команда",
          careers: "Карьера",
          partners: "Партнеры",
          news: "Новости"
        },
        legalLinks: {
          terms: "Условия использования",
          privacy: "Политика конфиденциальности",
          disclaimer: "Отказ от ответственности",
          compliance: "Соответствие",
          cookies: "Политика Cookie"
        }
      },
      comingSoon: {
        title: "Скоро",
        message: "Этот продукт находится в разработке и скоро будет запущен. Следите за обновлениями!",
        button: "Понятно"
      },
      // Product Details (using English for now)
      productDetails: productDetailsEn
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;
