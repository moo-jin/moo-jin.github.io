const projects = [
  {
    "id": "block-diffusion-llm",
    "org": "MLVLAB",
    "internship": ["2026.01 – 2026.07", "Jan – Jul 2026"],
    "unit": "Machine Learning & Vision Lab",
    "lab": "https://mlv.kaist.ac.kr/",
    "advisor": "Hyunwoo J. Kim",
    "date": [
      "2026.01 – 2026.03",
      "Jan – Mar 2026"
    ],
    "name": "Adaptive Block Diffusion",
    "subtitle": "Adaptive block-size generation for diffusion language models",
    "image": "tokens.svg",
    "alt": [
      "토큰을 블록으로 묶는 과정을 표현한 그림",
      "Illustration of tokens grouped into blocks"
    ],
    "stack": "Fast-dLLM v2 · AdaBlock · GSM8K",
    "page": 5,
    "summary": [
      "확산 언어 모델이 한 번에 생성할 토큰 수를 문장부호에 맞춰 조절하면 글을 더 빨리 생성할 수 있을지 실험했습니다. 두 방식 모두 GSM8K 60문항 중 54개를 맞혔고, 경계를 찾는 데 문제당 평균 1초가 더 걸렸습니다.",
      "I tested whether a diffusion language model could generate text faster by ending token blocks at punctuation. Both methods solved 54 of 60 GSM8K problems. Adaptive blocks took one extra second per problem on average."
    ],
    "work": [
      "확산 언어 모델은 여러 토큰을 한 블록으로 묶어 병렬로 생성합니다. 블록 길이가 고정돼 있으면 문장 중간에서 블록이 끝나 다음 단어를 예측할 수 있어도 앞 블록이 완성될 때까지 기다려야 합니다. Fast-dLLM v2 7B에서 토큰별 예측 신뢰도를 바탕으로 마침표, 쉼표, 줄바꿈에서 블록을 끝내도록 했습니다. 적절한 경계가 없으면 기존의 32토큰을 유지했습니다.",
      "Fast-dLLM v2 7B generates several tokens in parallel within a block. A fixed block can end mid-sentence, forcing the model to wait before generating a word it can already predict. I used token confidence to choose where to end each block at a period, comma or line break. If no suitable boundary appeared, I kept the full 32 tokens."
    ],
    "result": [
      "GSM8K 60문항에서 두 방식 모두 54개를 맞혔습니다. 경계를 탐색한 방식은 한 문제당 평균 1초가 더 걸렸고, 3.14의 소수점을 문장 끝으로 오인하는 사례가 있었습니다.",
      "Both methods answered 54 of 60 GSM8K questions correctly. Boundary detection added one second per question on average. It could also mistake a decimal point, as in 3.14, for the end of a sentence."
    ],
    "table": [
      [
        "방식",
        "정답 수",
        "평균 시간"
      ],
      [
        "Method",
        "Correct",
        "Mean time"
      ],
      [
        "32 tokens",
        "54/60",
        "4.3 s"
      ],
      [
        "AdaBlock v2",
        "54/60",
        "5.3 s"
      ]
    ],
    "github": "https://github.com/moo-jin/block-diffusion-llm"
  },
  {
    "id": "rirolab-vla",
    "org": "RIRO Lab",
    "unit": "Robust Intelligence & Robotics Laboratory",
    "lab": "https://rirolab.kaist.ac.kr/",
    "advisor": "Deahyung Park",
    "date": [
      "2025.08 – 2025.12",
      "Aug – Dec 2025"
    ],
    "name": [
      "Isaac Lab 기반 VLA 정밀 조작 평가",
      "Isaac Lab Pipeline for Evaluating Precision Manipulation"
    ],
    "subtitle": "Isaac Lab data collection and vision-language-action evaluation",
    "stack": "Isaac Lab · OpenVLA-7B · Isaac Sim",
    "page": 6,
    "image": "peg-insertion.png",
    "alt": [
      "로봇 팔이 핀을 구멍에 맞추는 시뮬레이션",
      "A simulated gripper aligning a peg with a hole"
    ],
    "summary": [
      "로봇이 핀을 구멍에 정확히 맞춰 넣는지 평가하는 파이프라인을 구축했습니다. 핀이 어긋나도 가장자리를 따라 미끄러져 들어가면 성공으로 집계되는 문제를 발견했습니다.",
      "I built a pipeline to test whether a robot could align a peg with a hole before insertion. The test also counted misaligned pegs that slid into place along the rim as successes."
    ],
    "work": [
      "Isaac Lab에서 강화학습으로 훈련한 로봇의 핀 삽입 시연 50개를 수집하고, 이 데이터로 OpenVLA-7B를 미세 조정했습니다. 작업대 전체를 보여 줄 때와 핀 주변을 확대했을 때의 삽입 성공률을 비교했습니다.",
      "I collected 50 peg-insertion demonstrations from a robot policy trained with reinforcement learning in Isaac Lab. I used them to fine-tune OpenVLA-7B and compared insertion success rates with a full view of the workbench and a close-up of the peg."
    ],
    "result": [
      "전체 화면에서는 삽입 성공률이 0%였고, 확대 화면에서도 10% 미만이었습니다. 시연 영상을 검토해 보니 로봇이 핀을 미리 정렬하지 않고 구멍 가장자리에 눌러 넣는 경우도 있었습니다. 접촉 센서를 추가하고 접촉력이 클수록 보상을 낮춰 시연용 정책을 다시 학습시켰습니다. 그 결과 삽입 전에 핀을 정렬하는 시연을 더 많이 수집할 수 있었습니다.",
      "Insertion success was 0% with the full view and below 10% with the close-up. Reviewing the demonstrations, I found that the robot sometimes pushed the peg against the rim to guide it into the hole. I added contact sensors and retrained the demonstration policy with a penalty for contact force. This produced more demonstrations in which the robot aligned the peg before insertion."
    ],
    "credit": [
      "RIRO Lab · 2025년 8월 31일 미팅 자료",
      "RIRO Lab · Meeting slides, 31 August 2025"
    ],
    "scenes": [
      [
        [
          "실험 환경",
          "Setup"
        ],
        "peg-insertion.png",
        [
          "외부 카메라에서 본 핀과 구멍",
          "Peg and hole as seen by the external camera"
        ]
      ],
      [
        [
          "삽입 동작 GIF",
          "Trial GIF"
        ],
        "peg-trial.gif",
        [
          "핀 끝과 구멍의 정렬을 확인하는 장면",
          "A simulated insertion trial"
        ]
      ]
    ]
  },
  {
    "id": "ee405-cube-delivery",
    "org": "EE405",
    "date": [
      "2025 가을 · 팀",
      "Fall 2025 · Team"
    ],
    "name": [
      "음성 명령으로 큐브 배달",
      "LLM-guided cube delivery"
    ],
    "subtitle": "Embodied AI System for LLM-Guided Cube Delivery",
    "image": "ee405-robot.png",
    "page": 3,
    "alt": [
      "녹색 로봇이 큐브를 옮기는 장면",
      "A mobile robot moving a cube"
    ],
    "stack": "ROS 2 · Gemini 2.5 Flash · Whisper · Karto SLAM · MPPI · ICP",
    "summary": [
      "“강아지 사진 앞의 큐브를 고양이 사진 앞으로 옮기고 돌아와.” 음성 지시를 로봇의 이동과 조작 순서로 바꿨습니다.",
      "I translated spoken instructions into actions to find, pick up and deliver a cube, then return to the start."
    ],
    "work": [
      "로봇 4실의 3인 팀에서 음성 입력과 작업 계획을 맡았습니다. Whisper로 음성을 텍스트로 바꾸고, Gemini에 주변 영상과 명령을 함께 전달했습니다. 큐브와 목적지의 위치가 달라져도 실행 순서를 정하도록 프롬프트를 설계했습니다.",
      "I handled speech input and task planning on a three-person team. I passed both the Whisper transcript and camera observations to Gemini, prompting it to plan actions as the layout changed."
    ],
    "result": [
      "계획을 ROS 2의 주행·조작 모듈과 연결했습니다. 팀은 Karto SLAM으로 만든 지도에서 MPPI로 장애물을 피하고, ICP로 큐브의 위치와 방향을 추정했습니다. 로봇 팔은 역기구학으로 큐브를 집어 지정된 위치에 놓았습니다.",
      "We connected the plan to navigation and manipulation in ROS 2. The robot used Karto SLAM for mapping, MPPI for obstacle avoidance, ICP for pose estimation and inverse kinematics for pick-and-place."
    ],
    "credit": [
      "EE405 강의 자료 · Team 8 발표 6쪽 수록",
      "EE405 lecture materials · Team 8 presentation, slide 6"
    ],
    "scenes": [
      [
        [
          "환경 스캔",
          "Scan"
        ],
        "map",
        [
          "공간을 탐색하며 지도를 만들고 큐브와 목적지를 확인합니다.",
          "Build a map and locate the target."
        ]
      ],
      [
        [
          "주행",
          "Navigate"
        ],
        "path",
        [
          "이동 계획을 따라 장애물을 피해 큐브에 접근합니다.",
          "Navigate around obstacles."
        ]
      ],
      [
        [
          "집기",
          "Pick"
        ],
        "pick",
        [
          "큐브의 위치와 방향을 추정해 그리퍼를 맞춥니다.",
          "Align the gripper with the cube."
        ]
      ],
      [
        [
          "배달",
          "Place"
        ],
        "drop",
        [
          "지정된 곳에 큐브를 놓고 출발점으로 복귀합니다.",
          "Deliver the cube and return to the start."
        ]
      ]
    ]
  },
  {
    "id": "stage-diffusion",
    "org": "CS492C",
    "date": [
      "2025 가을 · 팀",
      "Fall 2025 · Team"
    ],
    "name": [
      "캐릭터 진화 단계 제어",
      "Stage-controlled diffusion"
    ],
    "subtitle": "Stage-Controlled Conditional Diffusion for Character Evolution Generation",
    "page": 4,
    "stack": "SDXL · LoRA · Stage embedding",
    "image": "stages.png",
    "alt": [
      "단계 값을 0에서 1까지 바꿔 생성한 11개 이미지",
      "Eleven generated images as the stage varies from 0 to 1"
    ],
    "credit": [
      "CS492C · Team 17 프로젝트 포스터",
      "CS492C · Team 17 poster"
    ],
    "summary": [
      "프롬프트는 그대로 두고 0에서 1 사이의 값 하나로 캐릭터의 진화 단계를 조절했습니다.",
      "We controlled a character’s evolution with one continuous value while keeping the text prompt fixed."
    ],
    "work": [
      "캐릭터의 형태와 색을 유지할 수 있도록 이전 단계의 노이즈 제거 과정에서 분기해 0, 0.5, 1 단계의 학습 데이터를 만들었습니다. 단계 값을 MLP로 변환해 텍스트 임베딩에 더하고 SDXL의 U-Net을 LoRA로 미세 조정했습니다.",
      "I built training examples at stages 0, 0.5 and 1 by branching from intermediate denoising states. We added a learned stage embedding to the text representation and fine-tuned the SDXL U-Net with LoRA."
    ],
    "result": [
      "단계별 외형을 묘사한 문장에 대해 BLIP 캡션만 사용한 기준 모델보다 높은 CLIP 점수를 얻었습니다. 시각적 일관성은 단계별 생성 이미지를 나란히 놓고 확인했습니다.",
      "The model scored higher than the caption-only baseline on CLIP similarity to stage-specific descriptions. We checked consistency separately by comparing the generated images side by side."
    ]
  },
  {
    "id": "llm-judge",
    "org": "CS470",
    "date": [
      "2025 봄 · 팀",
      "Spring 2025 · Team"
    ],
    "name": [
      "평가 언어에 따른 LLM의 판단 편향",
      "Language bias in LLM judges"
    ],
    "subtitle": "Quantifying Linguistic Bias in LLM-as-a-Judge via Preference Accuracy and Attention Analysis",
    "page": 4,
    "stack": "HelpSteer 3 · LLM-as-a-Judge · Attention",
    "image": "language.png",
    "alt": [
      "언어 조합별 선호 판단 결과를 나타낸 히트맵",
      "Heatmap of pairwise preferences across languages"
    ],
    "credit": [
      "CS470 · Team P07 최종 포스터",
      "CS470 · Team P07 poster"
    ],
    "summary": [
      "같은 뜻의 답변도 언어에 따라 평가가 달라지는지, 세 모델의 판단을 사람의 선호와 비교했습니다.",
      "We compared three models’ judgments with human preferences across languages."
    ],
    "work": [
      "실험 설계와 번역 데이터 구성, 결과 분석을 맡았습니다. HelpSteer 3의 답변 쌍을 번역하고 역번역으로 의미를 확인했습니다. 모델의 판단이 사람의 선호와 얼마나 일치하는지 측정하고 어텐션 맵을 분석했습니다.",
      "I helped design the experiment, prepare translated HelpSteer 3 response pairs and analyze the results. We checked meaning through back-translation, measured agreement with human preferences and examined attention maps."
    ],
    "result": [
      "세 모델 모두에서 언어별 편향을 관찰했습니다. 팀의 편향 점수는 Gemini 2.5 Flash 0.17, GPT-4o mini 0.54, Qwen3-8B 1.34였습니다. 어텐션 점수가 높은 토큰만으로는 차이의 원인을 특정하기 어려웠습니다.",
      "All three models showed bias. Our bias scores were 0.17 for Gemini 2.5 Flash, 0.54 for GPT-4o mini and 1.34 for Qwen3-8B. High-attention tokens alone did not explain the differences."
    ]
  },
  {
    "id": "exp-clip",
    "org": "CS371",
    "date": [
      "2025 봄 · 개인",
      "Spring 2025 · Individual"
    ],
    "name": [
      "복합 표정의 제로샷 인식",
      "Zero-shot facial expression recognition"
    ],
    "subtitle": "Improving Zero-Shot Facial Expression Recognition by Integrating Exp-CLIP with CoCoOp",
    "page": 4,
    "stack": "Exp-CLIP · CoCoOp · PyTorch",
    "image": "expressions.png",
    "alt": [
      "복합 표정 11종의 분류 혼동 행렬",
      "Confusion matrix for eleven compound expressions"
    ],
    "credit": [
      "CS371 · RAF-Compound 평가 결과",
      "CS371 · RAF-Compound evaluation"
    ],
    "summary": [
      "기쁨과 놀람처럼 여러 감정이 함께 나타나는 얼굴을 분류하기 위해 이미지별로 프롬프트를 조정했습니다.",
      "I adapted prompts to each image to recognize expressions that combine emotions such as happiness and surprise."
    ],
    "work": [
      "표정 인식에 특화된 Exp-CLIP에 입력 이미지에 따라 프롬프트를 조정하는 CoCoOp을 결합했습니다. AffectNet으로 학습한 뒤 RAF-Compound의 복합 표정 11종에 대해 CoOp과 CoCoOp을 비교했습니다.",
      "I paired Exp-CLIP with CoCoOp, which conditions the prompt on the input image. After training on AffectNet, I compared CoOp and CoCoOp on eleven RAF-Compound categories."
    ],
    "result": [
      "저장된 평가 실행에서 CoOp의 정확도는 17.93%, CoCoOp은 27.40%였습니다. 혼동 행렬로 서로 자주 뒤바뀌는 표정을 확인했습니다.",
      "In the recorded evaluation, accuracy was 17.93% with CoOp and 27.40% with CoCoOp. I used the confusion matrix to identify commonly confused expressions."
    ]
  }
]
