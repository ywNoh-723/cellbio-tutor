/* 세포생물학 기말 튜터 · 학습 내용 (Ch.16–20)
   출처: 02. Final 폴더 강의자료 (ECB 5e 기반 슬라이드·핸드아웃). '교과서 보충' 표시는 슬라이드 밖 ECB 5e 내용. */
const CH = {
  16: {n: "세포 신호전달", en: "Cell Signaling", q: "세포는 바깥의 신호를 어떻게 읽어 반응으로 바꾸는가?", src: "ESCELLBIO5 Ch16 (전창덕)"},
  17: {n: "세포골격", en: "Cytoskeleton", q: "세포는 어떻게 모양을 버티고, 움직이고, 물질을 나르는가?", src: "ESCELLBIO5 Ch17 (전창덕)"},
  18: {n: "세포분열 주기", en: "The Cell-Division Cycle", q: "언제 복제하고 어떻게 나누며, 필요 없는 세포는 어떻게 스스로 죽는가?", src: "ecb5e Ch18 Lecture 1·2"},
  19: {n: "유성생식과 유전", en: "Sexual Reproduction & Genetics", q: "감수분열은 어떻게 다양성을 만들고 멘델 법칙을 설명하는가?", src: "Ch19 Part 1·2 handout"},
  20: {n: "세포 공동체", en: "Tissues, Stem Cells & Cancer", q: "세포는 어떻게 조직을 이루고, 줄기세포로 유지되며, 규칙이 깨지면 어떻게 암이 되는가?", src: "Ch20 Part 1 (ECM·junctions v2), Part 2 (stem cells), Part 3 (cancer)"}
};

const SECS = [
/* ======================= Ch.16 ======================= */
{id:"c16-principles", ch:16, s:"신호의 일반 원리", t:"신호전달의 일반 원리", en:"General principles of cell signaling",
 sum:"신호분자 → 수용체 → 세포 내 신호 단백질(분자 스위치) → 표적 단백질 → 반응. 같은 신호도 세포마다 다른 반응을 낸다.",
 flow:["신호분자(ligand)","수용체","세포 내 신호 단백질","효과기(대사 효소·유전자 조절 단백질·세포골격)","반응"],
 pts:[
  "**신호 범위 4가지**: contact-dependent(막에 붙은 신호, 직접 접촉) · paracrine(국소 확산) · synaptic(신경전달물질, 시냅스) · endocrine(호르몬이 혈류를 타고 먼 곳까지).",
  "**수용체 위치**: 크고 친수성인 신호 → 세포 표면 수용체. 작고 소수성인 신호(steroid, thyroid hormone)나 기체(NO) → 막을 통과해 세포 내 수용체/효소.",
  "**같은 신호, 다른 반응**: acetylcholine — 심근에서는 박동 감소, 침샘에서는 분비, 골격근에서는 수축. 수용체 종류와 세포 내 신호 단백질 구성이 다르기 때문.",
  "**신호 조합**: 생존·분열·분화 신호의 조합이 행동을 결정. 생존 신호가 모두 사라지면 대부분의 세포는 apoptosis(Ch18).",
  "**빠른 반응 vs 느린 반응**: 이미 있는 단백질을 변형(인산화 등) → 초~분. 유전자 발현 변화 → 분~시간.",
  "**분자 스위치 2종**: ① 인산화 스위치 — protein kinase가 켜고 protein phosphatase가 끈다(Ser/Thr 또는 Tyr). ② GTP 결합 단백질 — GTP 결합 시 ON, 자기 GTPase로 GTP→GDP 가수분해하면 OFF(삼량체 G 단백질, 단량체 Ras).",
  "**세포 표면 수용체 3종류**: ion-channel-coupled · G-protein-coupled(GPCR) · enzyme-coupled(대표: RTK).",
  "세포 간 교신 방식(강의 표): 직접 — adhesion(부착 인자·수용체), gap junction(connexon 통로), trogocytosis(결합한 막 일부가 떨어져 상대 세포에 붙거나 흡수), tunneling nanotube(세포 사이 관). 간접 — membrane vesicle(MVE 또는 막 budding), 가용성 매개체(cytokine·chemokine·hormone)."
 ],
 tbl:{cap:"신호 범위 비교", h:["방식","전달 경로","예"], r:[["Contact-dependent","막 결합 신호 ↔ 이웃 세포 수용체","Delta–Notch, 면역 시냅스"],["Paracrine","세포외액으로 국소 확산","성장인자, 염증 매개체"],["Synaptic","축삭 말단 → 시냅스 틈","acetylcholine 등 신경전달물질"],["Endocrine","혈류 → 전신","adrenaline, insulin, cortisol"]]},
 trap:["'같은 acetylcholine인데 반응이 다른 이유'는 신호분자가 아니라 **수용체·세포 내 단백질 차이**.","GTP 결합 단백질은 phosphatase가 아니라 **자기 GTPase 활성**으로 꺼진다(GAP가 가속)."],
 src:"Ch16 슬라이드: Signals act over long or short range · Molecular switches · Three main classes of receptors · 세포교신방법 표"},

{id:"c16-gpcr", ch:16, s:"GPCR·G 단백질", t:"GPCR과 삼량체 G 단백질", en:"G-protein-coupled receptors",
 sum:"7회 막관통 수용체가 신호를 받으면 Gα가 GDP를 GTP로 교환하고 α와 βγ가 각자 표적을 켠다. Gα의 GTPase가 스스로 꺼짐 시계를 쥔다.",
 flow:["신호 결합","GPCR 구조 변화","Gα: GDP → GTP 교환","α–GTP와 βγ 분리","표적(효소·이온 통로) 활성","Gα GTP 가수분해 → 재결합(OFF)"],
 pts:[
  "GPCR = 단일 폴리펩타이드가 막을 **7번 관통**. 가장 큰 막수용체 군(adrenaline, 냄새, 빛, 많은 약물 표적).",
  "G 단백질 = **α, β, γ 삼량체**. 비활성 상태에서 α에 GDP 결합. 활성 GPCR이 GEF처럼 작용해 GDP 방출 → GTP 결합.",
  "활성화 후 α(–GTP)와 βγ 복합체 **둘 다** 신호를 전달할 수 있다.",
  "α는 결합한 GTP를 스스로 가수분해(GTPase)하여 수 초 내 꺼짐 → βγ와 재결합.",
  "**Gs**: adenylyl cyclase 활성 → cAMP↑. **Gi**: adenylyl cyclase 억제, βγ는 K⁺ 통로 개방. **Gq**: phospholipase C-β 활성.",
  "**심장의 acetylcholine**: Gi의 βγ가 K⁺ 통로를 직접 연다 → 과분극 → 박동 감소.",
  "**콜레라 독소**: 장 상피 Gs-α를 ADP-ribosylation → GTP 가수분해 불가 → 계속 ON → cAMP 과다 → Cl⁻·물 유출 → 설사.",
  "**백일해 독소(pertussis)**: Gi-α를 ADP-ribosylation → GDP 상태로 고정(OFF) → 억제 신호 차단."
 ],
 tbl:{cap:"독소 비교", h:["독소","표적","결과"], r:[["Cholera toxin","Gs α","GTP 가수분해 차단 → 영구 ON, cAMP↑, 설사"],["Pertussis toxin","Gi α","GDP 결합 상태 고정 → 영구 OFF"]]},
 trap:["콜레라 = Gs **켜짐 고정**, 백일해 = Gi **꺼짐 고정**. 둘 다 ADP-ribosylation이라 헷갈림 주의.","심박 감소는 α가 아니라 **βγ**가 K⁺ 통로를 여는 것."],
 src:"Ch16 슬라이드: Stimulation of GPCRs activates G-protein subunits · Some G proteins directly regulate ion channels · Bacterial toxins"},

{id:"c16-camp", ch:16, s:"cAMP–PKA", t:"cAMP 경로: 효소를 켜고 유전자를 켠다", en:"The cyclic AMP pathway",
 sum:"Gs → adenylyl cyclase가 ATP에서 cAMP를 만들고, cAMP가 PKA를 켠다. 빠른 반응(대사 효소)과 느린 반응(CREB 전사)을 모두 낸다.",
 flow:["Adrenaline/glucagon","GPCR","Gs","Adenylyl cyclase (ATP→cAMP)","PKA 활성","효소 인산화(빠름) / CREB 인산화 → 전사(느림)"],
 pts:[
  "cAMP는 **adenylyl cyclase**가 ATP로부터 합성, **cAMP phosphodiesterase(PDE)**가 5′-AMP로 분해 → 농도가 빠르게 오르내림.",
  "cAMP의 주 표적 = **PKA(cAMP-dependent protein kinase)**: cAMP가 조절 소단위에 붙으면 촉매 소단위가 풀려나 활성.",
  "**빠른 반응**: 골격근에서 adrenaline → PKA → glycogen 분해(근육 에너지). 간에서 glucagon/adrenaline → glycogen 분해 → 혈당↑. 지방세포에서는 지방 분해.",
  "**느린 반응**: PKA가 핵으로 들어가 **CREB**(cAMP response element-binding protein)를 인산화 → 표적 유전자 전사.",
  "PDE 억제(예: caffeine)는 cAMP 신호를 연장한다(교과서 보충)."
 ],
 trap:["cAMP를 **만드는** 효소(adenylyl cyclase) vs **분해하는** 효소(PDE) 구분.","같은 cAMP–PKA라도 혈당↑(간)과 근육 에너지 사용(골격근)처럼 세포마다 결과가 다르다."],
 src:"Ch16 슬라이드: Many G proteins activate membrane-bound enzymes · The cyclic AMP pathway can activate enzymes and turn on genes · CREB"},

{id:"c16-ip3", ch:16, s:"IP₃·DAG·Ca²⁺", t:"Inositol phospholipid 경로와 Ca²⁺ 신호", en:"Inositol phospholipid pathway & Ca²⁺",
 sum:"Gq → PLCβ가 PIP₂를 IP₃와 DAG로 자른다. IP₃는 ER의 Ca²⁺을 풀고, DAG+Ca²⁺는 PKC를 켠다. Ca²⁺은 calmodulin을 통해 수많은 반응을 시작한다.",
 flow:["GPCR","Gq","Phospholipase C-β","PIP₂ → IP₃ + DAG","IP₃: ER Ca²⁺ 통로 개방","Ca²⁺ + DAG → PKC / Ca²⁺ → calmodulin → CaM-kinase·calcineurin"],
 pts:[
  "**PIP₂**(막 inositol phospholipid)를 **PLCβ**가 절단 → 수용성 **IP₃** + 막에 남는 **DAG**.",
  "IP₃는 세포질로 확산 → ER 막의 **IP₃-gated Ca²⁺ 통로** 개방 → 세포질 Ca²⁺ 급상승.",
  "DAG는 막에 남아 Ca²⁺과 함께 **PKC(protein kinase C)**를 막으로 불러 활성.",
  "세포질 Ca²⁺은 평소 매우 낮다(~10⁻⁷ M; 세포 밖·ER은 ~10⁻³ M) → 작은 유입도 강한 신호.",
  "**Calmodulin**: Ca²⁺ 4개가 결합하면 구조가 바뀌어 **CaM-kinase** 등을 활성.",
  "**Calcineurin** = Ca²⁺/calmodulin-dependent Ser/Thr **phosphatase** → NFAT 탈인산화 → 핵 이동(T세포 활성).",
  "Ca²⁺이 시작하는 과정: 수정 시 Ca²⁺ 파동(Ch19), 근수축(Ch17), 신경전달물질 분비, 유전자 발현.",
  "T세포 예(슬라이드): TCR/CD28 → Zap70 → PLCγ → IP₃+DAG → Ca²⁺ → NFAT / ERK; 병렬로 PI3K → PIP₃ → Akt → mTORC1 → 대사·생존·성장 → 클론 증식."
 ],
 tbl:{cap:"두 번째 전령 정리", h:["전령","생성 효소","주요 표적"], r:[["cAMP","Adenylyl cyclase","PKA"],["IP₃","PLCβ (PIP₂ 절단)","ER IP₃-gated Ca²⁺ 통로"],["DAG","PLCβ (PIP₂ 절단)","PKC (+Ca²⁺)"],["Ca²⁺","IP₃에 의한 방출","Calmodulin → CaM-kinase, calcineurin; troponin(근육)"],["cGMP","Guanylyl cyclase","PKG → 평활근 이완"]]},
 trap:["IP₃는 **ER로**, DAG는 **막에 남는다**. PKC 활성에는 DAG와 Ca²⁺ 둘 다 필요.","Calcineurin은 kinase가 아니라 **phosphatase**."],
 src:"Ch16 슬라이드: The inositol phospholipid pathway triggers a rise in Ca²⁺ · A Ca²⁺ signal triggers many processes · calcineurin · T cell signaling"},

{id:"c16-no", ch:16, s:"NO·cGMP·증폭", t:"기체 신호 NO와 신호의 속도·민감도·적응", en:"NO gas signaling; speed, sensitivity, adaptation",
 sum:"혈관 내피의 NO가 이웃 평활근으로 확산해 guanylyl cyclase → cGMP → 이완을 일으킨다. GPCR 연쇄반응은 증폭되고, 지속 자극에는 적응한다.",
 flow:["Acetylcholine (신경말단)","내피세포 GPCR","NO synthase: arginine → NO","NO 확산 → 평활근","Guanylyl cyclase","cGMP↑ → 이완(혈관 확장)"],
 pts:[
  "NO는 막을 그냥 통과하고 수 초 안에 사라져 **국소적**으로만 작용.",
  "평활근의 NO 수용체 = 세포 내 **guanylyl cyclase** → cGMP.",
  "**Nitroglycerin**: 체내에서 NO로 바뀌어 관상혈관 확장 → 협심증 치료.",
  "**Sildenafil(Viagra)**: cGMP를 분해하는 **cGMP phosphodiesterase(PDE5)** 억제 → cGMP 지속.",
  "**증폭**: 연쇄 각 단계의 효소가 다수의 하류 분자를 활성(예: 시각 rod 세포에서 광자 하나로 수많은 cGMP 분해).",
  "**적응(adaptation)**: 계속되는 자극에는 수용체 인산화(GPCR kinase) + arrestin 결합으로 둔감화 → 변화에 민감하게 반응(교과서 보충)."
 ],
 trap:["Sildenafil은 NO를 늘리는 약이 아니라 **cGMP 분해를 막는** 약.","NO 수용체는 표면 GPCR이 아니라 **세포 내 효소**."],
 src:"Ch16 슬라이드: A GPCR pathway generates a dissolved gas · Nitroglycerin · Sildenafil · Speed, sensitivity, adaptability"},

{id:"c16-rtk", ch:16, s:"RTK–Ras–MAPK·PI3K", t:"효소 연결 수용체: RTK → Ras → MAPK, PI3K → Akt", en:"Enzyme-coupled receptors (RTKs)",
 sum:"성장인자가 RTK를 이량체화 → 서로의 tyrosine 인산화 → 도킹 단백질이 모여 Ras(단량체 GTPase)를 켜고 MAPK 연쇄로 증식, PI3K–Akt로 생존·성장 신호를 보낸다.",
 flow:["성장인자","RTK 이량체화","교차 tyrosine 인산화","SH2 단백질 도킹(Grb2–Ras-GEF)","Ras: GDP → GTP","Raf (MAPKKK) → Mek (MAPKK) → Erk (MAPK)","전사인자 인산화 → 증식·분화"],
 pts:[
  "RTK 활성: 신호가 두 수용체를 묶음 → 키나아제 도메인이 서로를 **교차 인산화** → 인산화 tyrosine이 신호 단백질의 **도킹 자리**.",
  "**Ras** = 지질로 막에 고정된 **단량체 GTPase**. **Ras-GEF**가 GDP→GTP 교환으로 켜고, **Ras-GAP**이 GTP 가수분해를 촉진해 끈다.",
  "**MAPK 연쇄**: Raf(MAPKKK) → Mek(MAPKK) → Erk(MAPK). 각 단계가 다음 키나아제를 인산화 → 증폭, 최종적으로 전사인자 인산화(예: cyclin D 유도, Ch18).",
  "Ras 돌연변이(GTP 가수분해 불가 → 항상 ON)는 인간 암의 약 30%에서 발견(교과서).",
  "**PI3K**: 막의 PIP₂를 인산화해 **PIP₃** 생성 → PH 도메인 단백질 도킹 자리.",
  "**Akt(PKB)**: PIP₃에 모여 활성 → **Bad** 인산화 → Bad가 Bcl2를 놓아줌 → **apoptosis 억제(생존)**. 또 **mTOR** 경로를 켜 세포 **성장**(단백질 합성) 촉진.",
  "Rho family GTPase(Rho, Rac, Cdc42)도 같은 원리의 단량체 GTPase로 actin 세포골격을 재배열(Ch17).",
  "Protein kinase network: 여러 경로가 교차(crosstalk)하며 정보를 통합해 복잡한 세포 행동을 결정."
 ],
 tbl:{cap:"GTP 결합 단백질 두 종류", h:["","삼량체 G 단백질","단량체 GTPase (Ras 등)"], r:[["켜는 것","활성 GPCR","Ras-GEF"],["끄는 것","α 자체 GTPase (RGS가 가속)","Ras-GAP"],["주로 연결","GPCR","RTK"]]},
 trap:["MAPK 순서: **MAPKKK(Raf) → MAPKK(Mek) → MAPK(Erk)**. K가 많을수록 상류.","Akt의 생존 효과는 Bcl2를 직접 만드는 게 아니라 **Bad를 인산화해 무력화**하는 것."],
 src:"Ch16 슬라이드: Activated RTKs recruit signaling proteins · Most RTKs activate Ras · MAPK · PI 3-kinase produces lipid docking sites · T cell PI3K–Akt–mTORC1"},

{id:"c16-intra", ch:16, s:"세포 내 수용체·식물", t:"세포 내 수용체, 식물의 신호", en:"Intracellular receptors; plants",
 sum:"Steroid·thyroid hormone 같은 소수성 신호는 막을 통과해 핵수용체(전사인자)에 결합하고 유전자를 직접 켠다. 식물은 주로 수용체 Ser/Thr kinase를 쓴다.",
 flow:["소수성 호르몬","막 통과","세포질/핵 수용체 결합","수용체 구조 변화","DNA 결합 → 전사 개시","1차 반응 유전자 → 2차 반응 유전자"],
 pts:[
  "예: **cortisol, estradiol, testosterone, thyroid hormone(thyroxine)**, vitamin D. 혈액에서 운반 단백질에 실려 이동.",
  "**핵수용체 superfamily** = 리간드가 붙으면 활성화되는 **전사 조절 단백질**. 반응이 느리고 오래감.",
  "Cortisol 수용체는 세포질에서 결합 후 핵으로 이동, 일부는 이미 핵에 있음.",
  "식물: RTK는 거의 없고 **수용체 Ser/Thr kinase**가 주류, GPCR 역할도 작음. Ethylene(과일 숙성), phytochrome(빛 수용) 등 고유 체계.",
  "세포 정체성도 전사인자 조합이 결정 → iPS 재프로그래밍(Ch20)의 원리."
 ],
 trap:["Adrenaline·insulin은 **표면 수용체**(친수성). 스테로이드는 **세포 내**.","핵수용체 자체가 효소가 아니라 **전사인자**."],
 src:"Ch16 슬라이드: Some extracellular signal molecules cross the membrane · Plants make use of different receptors · Protein kinase networks"},

/* ======================= Ch.17 ======================= */
{id:"c17-overview", ch:17, s:"세 가지 섬유", t:"세포골격의 세 섬유 한눈에", en:"Three types of filaments",
 sum:"Intermediate filament(10 nm, 기계적 강도), microtubule(25 nm, 수송 레일·방추사), actin filament(7 nm, 세포 표면 모양·운동). 각각 단위체, 극성, 모터가 다르다.",
 pts:[
  "세포골격은 고정된 뼈대가 아니라 세포가 모양을 바꾸고, 분열하고, 환경에 반응할 때 계속 재편되는 **동적 구조**.",
  "기능: 모양·기계적 강도, 수축·이동, 신호전달, endocytosis, 염색체 분리, 세포질분열, 세포 내 수송, 섬모·편모·lamellipodia 형성.",
  "고염·비이온성 계면활성제 처리에도 IF는 남고 다른 섬유는 녹는다 → IF가 가장 질기다."
 ],
 tbl:{cap:"세 섬유 비교", h:["","Intermediate filament","Microtubule","Actin filament"], r:[["직경","~10 nm","~25 nm (속빈 관, 내경 12)","~7 nm"],["단위체","섬유형 단백질(keratin, vimentin, neurofilament, lamin)","αβ-tubulin 이량체","G-actin"],["뉴클레오타이드","없음","GTP (β-tubulin)","ATP"],["극성","없음","있음 (+/−)","있음 (+/−)"],["모터","없음","Kinesin(+), dynein(−)","Myosin"],["대표 기능","기계적 강도, 핵막 지지","소기관 위치·수송, 방추사, 섬모","세포피질, 운동, 수축, 세포질분열"]]},
 trap:["극성이 **없는** 섬유 = IF → 모터 단백질도 없다.","직경 순서: MT(25) > IF(10) > actin(7)."],
 src:"Ch17 슬라이드: Cytoskeleton 개요 · CHAPTER CONTENTS"},

{id:"c17-if", ch:17, s:"중간섬유", t:"중간섬유: 질긴 밧줄과 핵막 그물", en:"Intermediate filaments",
 sum:"코일드코일 이량체가 엇갈린 역평행 사량체가 되고, 사량체 8개가 꼬여 밧줄이 된다. 상피의 keratin, 핵의 lamin이 대표이며 고장 나면 물집·조로증이 생긴다.",
 flow:["α-helix 단량체","Coiled-coil 이량체","역평행·엇갈린 사량체(극성 소실)","사량체 8개 측면 결합","밧줄형 10 nm 섬유"],
 pts:[
  "**Central rod domain**은 종류마다 크기·서열이 비슷해 서로 포장되고, **terminal domain**은 달라 세포질 특정 성분과 상호작용.",
  "가장 중요한 기능: 세포가 다른 세포·ECM과 맞닿는 곳의 **기계적 지지**. 세포 운동에는 관여하지 않음.",
  "상피 keratin은 **desmosome**(세포–세포)과 **hemidesmosome**(세포–기저막)으로 이웃·기저막과 연결(Ch20).",
  "**Nuclear lamina**: 핵막 안쪽의 **lamin** 그물. 염색체 부착 자리 제공. 조립·해체는 **lamin 인산화**로 조절(M-Cdk, Ch18).",
  "**Plectin**: IF를 묶고, IF를 microtubule·actin과 연결.",
  "**SUN(핵막 안쪽)–KASH(핵막 바깥쪽)** 단백질이 세포질 골격과 lamina/염색체를 핵막 너머로 연결."
 ],
 tbl:{cap:"IF 종류와 질환", h:["종류","위치","질환 연결"], r:[["Keratin","상피세포","Epidermolysis bullosa simplex (keratin 또는 plectin 돌연변이 → 가벼운 마찰에도 물집)"],["Vimentin 계열","결합조직·근육·glia","근육 IF → muscular dystrophy"],["Neurofilament","신경세포","신경퇴행"],["Nuclear lamin","핵막 안쪽 (모든 핵)","Progeria (lamin A 돌연변이 → 핵 구조 결함, 조기 노화)"]]},
 trap:["**Pemphigus**는 keratin 돌연변이가 아니라 **desmosomal cadherin에 대한 자가항체** → 물집.","EBS(keratin/plectin 유전 돌연변이)와 pemphigus(자가면역)를 구분."],
 src:"Ch17 슬라이드: Intermediate filaments are strong and ropelike · strengthen against stress · nuclear lamina · progeria · plectin · SUN/KASH · pemphigus"},

{id:"c17-mt", ch:17, s:"미세소관·동적 불안정성", t:"미세소관: 구조, 중심체, 동적 불안정성, 약물", en:"Microtubules & dynamic instability",
 sum:"αβ-tubulin 13개 원섬유로 된 속빈 관. 중심체의 γ-tubulin ring에서 (−)끝이 시작되고 (+)끝이 자라고 줄기를 반복한다. GTP cap이 사라지면 급격히 줄어든다.",
 flow:["GTP-tubulin이 (+)끝에 결합","GTP cap → 계속 성장","성장이 느려지면 cap의 GTP 가수분해","GDP-tubulin은 느슨 → 원섬유가 벗겨짐","급격한 수축(catastrophe)","다시 GTP cap 획득 시 rescue"],
 pts:[
  "13개 **protofilament**, 모든 이량체가 같은 방향 → 구조적 **극성**. (+)끝에 β-tubulin 노출, 빠르게 자람.",
  "외경 ~25 nm, 내경 ~12 nm, 길이 최대 50 µm.",
  "**MTOC**: 동물세포 중심체(centrosome), 섬모의 basal body, 효모의 spindle pole body.",
  "**Centrosome** = 직각으로 놓인 centriole 한 쌍 + 기질 속 **γ-tubulin ring complex**(핵형성). (−)끝은 중심체에 묻히고 (+)끝은 세포질로.",
  "Centriole: 9개 **triplet** 미세소관, 스스로 복제. 레이저로 제거해도 방추사 형성 가능, centriole 없는 초파리도 발생은 정상(섬모·편모 없어 출생 직후 사망).",
  "**선택적 안정화**: (+)끝이 피질의 capping 단백질을 만나면 안정 → 한쪽으로 치우친 배열 → **세포 극성화**(낚싯줄 비유). 면역 시냅스에서 T세포 MTOC가 표적 쪽으로 이동.",
  "동적 불안정성은 방추사가 염색체를 '탐색·포획'하는 근거(Ch18)."
 ],
 tbl:{cap:"세포골격 약물 (Table 17-2)", h:["약물","작용","결과"], r:[["Taxol (paclitaxel)","MT에 결합해 안정화","해체 불가 → 분열 정지 (항암제)"],["Colchicine, colcemid","유리 tubulin에 결합 → 중합 차단","방추사 형성 실패 → M기 정지"],["Vinblastine, vincristine","tubulin에 결합 → 중합 차단","분열 정지 (항암제)"],["Nocodazole","tubulin 중합 차단","MT 해체"],["Phalloidin","F-actin에 결합해 안정화","형광 염색에 사용"],["Cytochalasin","(+)끝 캡 → 중합 차단","actin 섬유 형성 억제"],["Latrunculin","actin 단량체에 결합","중합 억제"]]},
 trap:["Taxol은 **안정화**, colchicine은 **중합 억제** — 둘 다 분열을 멈추지만 정반대 기전.","Centriole이 방추사 형성에 **절대 필수는 아님**."],
 src:"Ch17 슬라이드: Microtubules are hollow tubes · centrosome · γ-tubulin · dynamic instability · GTP hydrolysis · drugs · selective stabilization"},

{id:"c17-motor", ch:17, s:"모터 단백질·수송", t:"모터 단백질과 세포 내 수송", en:"Motor proteins drive intracellular transport",
 sum:"Kinesin은 대부분 (+)끝으로, cytoplasmic dynein은 (−)끝으로 간다. 머리는 ATP를 가수분해하며 걷고, 꼬리는 화물을 잡는다.",
 flow:["ATP 결합(앞 머리)","구조 변화 → 뒤 머리가 앞으로 넘어감","8 nm 한 걸음","ATP 가수분해·Pi 방출(뒤 머리 느슨)","반복 = hand-over-hand 보행"],
 pts:[
  "모터 = 이량체: 두 개의 구형 **머리**(ATP 결합·가수분해, 섬유 결합) + **꼬리**(화물과 직접 또는 adaptor로 결합).",
  "축삭의 MT는 모두 (+)끝이 축삭 말단 쪽 → 말단으로 가는 수송(anterograde)은 **kinesin**, 세포체로 돌아오는 수송(retrograde: 낡은 미토콘드리아, 말단에서 흡수한 물질)은 **dynein**. 척수→어깨 근육까지 약 2일.",
  "**소기관 배치**: kinesin이 ER을 바깥쪽으로 펼치고, dynein이 Golgi를 중심체 근처로 끌어온다.",
  "In vitro 운동 실험: 유리에 꼬리로 붙은 kinesin이 ATP와 함께 MT를 미끄러뜨림. 단일 kinesin 분자 ~0.3 µm/s, 8 nm 걸음.",
  "Myosin은 actin 위를 걷는 모터(대부분 (+)끝 방향)."
 ],
 tbl:{cap:"모터 비교", h:["모터","레일","방향","예"], r:[["Kinesin","MT","대부분 (+)끝","축삭 말단 쪽 수송, ER 바깥쪽 배치"],["Cytoplasmic dynein","MT","(−)끝","역행 수송, Golgi 중심 배치"],["Ciliary dynein","섬모 doublet MT","(−)끝","섬모·편모 굽힘"],["Myosin I / II","Actin","(+)끝","소포 이동 / 근수축"]]},
 trap:["방향 암기: **K**inesin = 바깥(+), **D**ynein = 안쪽(−).","ER은 kinesin(바깥), Golgi는 dynein(안쪽)."],
 src:"Ch17 슬라이드: Microtubules guide transport along the axon · Motor proteins · kinesin gliding · single kinesin · organelle positioning"},

{id:"c17-cilia", ch:17, s:"섬모·편모", t:"섬모와 편모: 9+2와 dynein", en:"Cilia and flagella",
 sum:"9개 doublet + 중앙 2개(9+2) 축사에서 doublet 사이의 ciliary dynein이 미끄러짐을 만들고, nexin·radial spoke 연결이 이를 굽힘으로 바꾼다.",
 pts:[
  "호흡기 상피 섬모: 빠른 **power stroke**(펴진 채 액체를 밀어냄) + 느린 **recovery stroke**(말려 돌아옴). 한 주기 0.1–0.2초.",
  "편모(정자 등)는 파동 운동으로 세포를 액체 속에서 추진.",
  "**9+2 배열**: 바깥 9개 doublet(각각 dynein 두 줄) + 중앙 single MT 2개.",
  "Doublet만 떼어 ATP를 주면 망원경처럼 **미끄러진다**; 온전한 편모는 nexin·radial spoke가 묶어 **굽힘**으로 전환.",
  "섬모·편모는 세포 가장자리로 이동한 centriole인 **basal body**에서 자란다. Basal body/centriole = **9개 triplet, 중앙 없음(9+0)**."
 ],
 tbl:{cap:"구조 비교", h:["구조","배열","중앙"], r:[["섬모·편모 축사","9 doublet","2개 single MT (9+2)"],["Basal body / centriole","9 triplet","없음"]]},
 trap:["축사는 **doublet**, basal body는 **triplet**.","굽힘은 dynein 단독이 아니라 **dynein + 연결 단백질**의 결과."],
 src:"Ch17 슬라이드: Cilia and flagella contain stable microtubules moved by dynein · 9+2 · basal bodies"},

{id:"c17-actin", ch:17, s:"액틴·세포 이동", t:"액틴 섬유와 세포 이동", en:"Actin filaments & cell crawling",
 sum:"ATP-actin이 (+)끝에 붙고 ADP-actin이 (−)끝에서 떨어지는 treadmilling. ARP 복합체의 가지 그물이 lamellipodium을 밀고, Rho·Rac·Cdc42가 구조를 고른다.",
 flow:["돌출(protrusion): (+)끝 actin 중합이 막을 밀어냄","부착(attachment): 기질과 새 접착점(integrin)","견인(traction): 뒤쪽 myosin 수축이 몸체를 끌어옴","뒤쪽 접착 해제 → 반복"],
 pts:[
  "**G-actin**(42 kDa, ATP/ADP 결합 틈) → **F-actin**(두 가닥 나선, 37 nm마다 꼬임). 근육은 α-actin, 일반 세포는 β·γ-actin.",
  "중합 직후 ATP가 ADP로 가수분해 → 섬유 안정성 감소. **Treadmilling**: (+)끝 첨가 = (−)끝 손실 → 길이 일정, 단량체는 + → − 로 이동.",
  "MT는 dynamic instability, actin은 treadmilling으로 길이를 조절(다른 방식).",
  "**핵형성(nucleation)** 단백질이 중합 개시를 조절: **ARP 복합체** → 기존 섬유 옆에서 가지 → 그물(lamellipodium). **Formin** → 곧은 비분지 섬유(filopodia, 수축 고리).",
  "Actin 결합 단백질: thymosin(단량체 격리), profilin(단량체 첨가 촉진), cofilin(해체), capping protein((+)끝 보호), 교차결합(filamin 그물, fimbrin·α-actinin 다발), myosin(이동).",
  "세포 피질(cortex): 원형질막 바로 아래 actin 그물 → 모양·이동.",
  "**Rho → 수축성 stress fiber(다발)**, **Rac → 세포 전체 둘레의 거대 lamellipodium**, **Cdc42 → 다수의 filopodia**.",
  "**Myosin I**: 머리 1개, 꼬리로 소포·막에 결합, 항상 (+)끝으로 걸어 소포 이동이나 막 모양 변화.",
  "**Wiskott–Aldrich 증후군**: X-연관 열성(남성), 습진·혈소판감소·면역결핍. WASp는 ARP 복합체 활성 인자(교과서 보충).",
  "**Salmonella SipA**: actin을 중합·안정화 → 막 ruffle로 세균을 감싸 세포 안으로 침투."
 ],
 trap:["가지 그물 = **ARP**, 곧은 섬유 = **formin**.","Rho/Rac/Cdc42 ↔ stress fiber/lamellipodia/filopodia 짝 맞추기는 단골.","Cytochalasin(중합 억제) vs phalloidin(안정화)."],
 src:"Ch17 슬라이드: Actin filaments are thin and flexible · treadmilling · nucleating proteins · cell crawling · leading edge (ARP) · Rho-family GTPases · Myosin-I · WAS · SipA"},

{id:"c17-muscle", ch:17, s:"근수축", t:"근수축: sliding filament와 Ca²⁺ 스위치", en:"Muscle contraction",
 sum:"Sarcomere에서 myosin II 머리가 ATP 주기로 actin을 끌어당기며 미끄러진다. 신경 자극 → T-tubule → SR Ca²⁺ 방출 → troponin–tropomyosin 이동이 수축을 켠다.",
 flow:["활동전위가 T-tubule로 전파","전압 개폐 Ca²⁺ 통로(T-tubule)","물리적 연결 → SR Ca²⁺ 방출 통로 개방","세포질 Ca²⁺↑ → troponin 결합","Tropomyosin이 myosin 결합 자리에서 비켜남","Myosin 머리 주기 → 수축"],
 pts:[
  "**Myosin II**: heavy chain 2개(구형 머리 + 코일드코일 꼬리) + light chain. 꼬리끼리 모여 **양극성 섬유**(가운데 bare zone, 양쪽 머리가 반대 방향).",
  "양극성 myosin II는 방향이 반대인 두 actin 섬유를 서로 미끄러뜨림(근육·비근육 공통).",
  "골격근 세포 = 다핵 거대세포(직경 ~50 µm), **myofibril** → 반복 단위 **sarcomere**.",
  "**Z disc**에 actin (+)끝 고정, 가운데 굵은 myosin 섬유. 수축 시 섬유 길이는 그대로, **겹침이 늘어나** sarcomere가 짧아짐.",
  "**Myosin 머리 주기**: ① 부착(rigor) ② ATP 결합 → actin에서 떨어짐 ③ ATP 가수분해 → 머리 젖혀짐(cocked) ④ 약하게 재결합, **Pi 방출 → power stroke** ⑤ ADP 방출 → 다시 부착 상태.",
  "ATP가 없으면 머리가 떨어지지 못함 → **사후경직(rigor mortis)**.",
  "Tropomyosin: actin 홈에 붙은 막대(7개 actin 담당). Troponin: tropomyosin 끝의 Ca²⁺ 감지 복합체.",
  "Ca²⁺이 SR로 다시 펌핑되면 이완. 평활근·비근육 세포는 Ca²⁺/calmodulin → myosin light chain 인산화로 조절(교과서 보충)."
 ],
 tbl:{cap:"수축 시 띠 변화", h:["부위","수축 시"], r:[["Sarcomere (Z–Z)","짧아짐"],["I band (actin만)","짧아짐"],["H zone (myosin만)","짧아짐/사라짐"],["A band (myosin 길이)","변화 없음"],["Actin·myosin 섬유 자체","변화 없음"]]},
 trap:["ATP **결합**은 분리, ATP **가수분해**는 장전, **Pi 방출**은 power stroke.","T-tubule Ca²⁺ 통로와 SR 방출 통로는 **물리적으로 연결**되어 있다."],
 src:"Ch17 슬라이드: Myosin-II filaments · sarcomeres · sliding filament · myosin ATP cycle · T tubules & SR · tropomyosin & troponin"},

/* ======================= Ch.18 ======================= */
{id:"c18-overview", ch:18, s:"주기 개요·MPF", t:"세포주기 개요와 MPF 발견", en:"Overview of the cell cycle",
 sum:"G1 → S → G2 → M. 대부분은 interphase이고 M기는 짧지만 극적이다. 개구리 난자의 MPF = M-Cdk(M cyclin + Cdk).",
 pts:[
  "세 질문: ① 내용물을 어떻게 복제하나 ② 어떻게 둘로 나누나 ③ 모든 단계를 어떻게 순서대로 조율하나(조절계).",
  "**G1**(성장·결정) → **S**(DNA 복제) → **G2**(준비·점검) → **M**(유사분열 + 세포질분열).",
  "초기 배아(개구리)는 성장 단계를 건너뜀: G1·G2가 거의 없어 매우 빠르게 분열.",
  "**MPF 실험**: M기 Xenopus 난자의 세포질을 G2 정지 난모세포에 주입 → M기 진입. 크고 동기화된 난자 덕분. MPF = **M-Cdk**.",
  "조절 유전자는 **효모 온도민감성(ts) cdc 돌연변이** 스크린으로 발견: 고온에서 모든 돌연변이 세포가 **같은 단계**에 멈춤 → 그 단계에서 유전자가 작용(Hartwell; Ch19 도구)."
 ],
 trap:["배아 주기가 빠른 이유 = **G1·G2 생략**(성장 없이 나눔).","ts 돌연변이의 논리: 정지 지점 = 유전자 작용 지점."],
 src:"Ch18 Lecture 1: three questions · four phases · MPF · ts cdc mutants"},

{id:"c18-cdk", ch:18, s:"Cyclin–Cdk 조절", t:"Cyclin–Cdk: 엔진과 장갑", en:"Cdks, cyclins and their control",
 sum:"Cdk(손)는 늘 있고 cyclin(장갑)이 오르내리며 언제 무엇을 할지 정한다. 조절 방법은 네 가지: 만들기, 부수기, 인산화, 억제자.",
 flow:["Cyclin 서서히 합성(전사)","Cdk 결합","Wee1이 억제 인산 부착(OFF)","Cdc25가 제거 → ON","양성 되먹임: M-Cdk → Cdc25 활성","APC/C → cyclin 유비퀴틴화 → proteasome 분해"],
 pts:[
  "**Cdk 농도는 일정**, cyclin만 오르내림. 서서히 오르고(합성) 급히 떨어짐(APC/C 분해, 한 방향).",
  "비유: Cdk = 손(키나아제 활성), cyclin = 장갑(무엇을 언제 잡을지). 쓴 장갑은 버려 주기는 앞으로만 진행.",
  "**4가지 조절**: ① cyclin 전사(예: mitogen이 G1 cyclin 유도) ② cyclin 분해(APC/C → ubiquitin → proteasome) ③ Cdk 인산화(Wee1이 억제 인산 부착, Cdc25가 제거) ④ Cdk 억제 단백질(CKI: **p27, p21**) 결합.",
  "M cyclin은 서서히 쌓이지만 M-Cdk 활성은 한꺼번에 켜짐: **양성 되먹임** — 약간의 활성 M-Cdk가 Cdc25를 켜고(Wee1은 억제) → 더 많은 M-Cdk. 결과적으로 '반쯤' 유사분열은 없다(all-or-none).",
  "Cyclin D만 예외적으로 주기 자체가 아니라 **외부 mitogen**이 수준을 정함."
 ],
 tbl:{cap:"Cyclin–Cdk 릴레이", h:["복합체","Cyclin","Cdk","유발 사건"], r:[["G1-Cdk","Cyclin D","Cdk4/6","Start 통과 (mitogen 의존)"],["G1/S-Cdk","Cyclin E","Cdk2","복제 개시 결정(commitment), 중심체 복제"],["S-Cdk","Cyclin A","Cdk2","DNA 복제 개시, 재허가 차단"],["M-Cdk","Cyclin B","Cdk1","유사분열 진입 (= MPF)"]]},
 trap:["Wee1 = **kinase(OFF)**, Cdc25 = **phosphatase(ON)**. 이름만 보고 반대로 외우기 쉬움.","Cdk 양은 변하지 않는다 → 활성 변화는 cyclin·인산화·CKI 때문."],
 src:"Ch18 Lecture 1: Cdk is the engine · relay table · APC/C · Wee1/Cdc25 · positive feedback · p27/p21 · four ways"},

{id:"c18-checkpoint", ch:18, s:"체크포인트·Rb·p53", t:"체크포인트, G1 결정, Rb와 p53", en:"Checkpoints, G1, Rb and p53",
 sum:"G1/S, G2/M, metaphase→anaphase 세 곳에서 브레이크. G1은 분열·휴지(G0)·영구정지를 결정한다. Mitogen은 Rb를 인산화해 브레이크를 풀고, DNA 손상은 p53 → p21로 Cdk를 끈다.",
 flow:["Mitogen","Ras–MAPK → cyclin D 전사","G1-Cdk, G1/S-Cdk","Rb 인산화(불활성)","E2F 해방 → S기 유전자 ON","S기 진입"],
 pts:[
  "**G1/S**: 환경이 좋은가? → 브레이크 = **CKI**가 S 진입 차단.",
  "**G2/M**: DNA가 다 복제되고 손상이 없는가? → 브레이크 = **Cdc25 억제** → M-Cdk가 억제 인산을 유지.",
  "**Metaphase → anaphase**: 모든 염색체가 붙었나? → 브레이크 = **APC/C 억제**(spindle assembly checkpoint).",
  "G1의 세 갈래: S기로 진행 / **G0** 휴지(간세포 — 다시 진입 가능) / 영구 정지(말단분화: 신경, 근육).",
  "**Rb**: 저인산화 Rb가 S기 유전자 전사인자(E2F)를 붙잡는 브레이크. Mitogen → G1-Cdk·G1/S-Cdk가 Rb 인산화 → 브레이크 해제.",
  "Rb 소실 → mitogen 없이도 S기 진입. 망막모세포종(retinoblastoma)에서 처음 발견.",
  "**p53**('유전체의 수호자'): DNA 손상 시 안정화 → **p21**(CKI) 전사 → G1/S-Cdk·S-Cdk OFF → 수선 시간 확보(심하면 apoptosis). 인간 암의 약 절반에서 돌연변이."
 ],
 tbl:{cap:"체크포인트와 브레이크", h:["지점","질문","브레이크"], r:[["G1 → S","환경이 좋은가? DNA 손상은?","CKI (p27; 손상 시 p53→p21)"],["G2 → M","복제 완료·손상 없음?","Cdc25 억제 → M-Cdk 인산화 유지"],["Metaphase → anaphase","모든 kinetochore 부착?","APC/C 억제 (SAC)"]]},
 trap:["체크포인트별 브레이크는 4가지 조절 방법 중 하나씩: G1=CKI, G2=인산화(Cdc25), M=분해(APC/C).","Rb는 **인산화되면 꺼진다**(브레이크가 풀림)."],
 src:"Ch18 Lecture 1: Checkpoints · G1 decision · Mitogens inactivate Rb · p53 · Lecture 2: unfinished DNA stops the cycle in G2"},

{id:"c18-s", ch:18, s:"S기·한 번만 복제", t:"S기: 한 주기에 딱 한 번 복제", en:"S phase: once and only once",
 sum:"G1(Cdk 낮음)에 origin이 허가(licensing)되고, S기(Cdk 높음)에 발화(firing)하며 재허가가 막힌다. 낮은 Cdk = 허가만, 높은 Cdk = 발화만.",
 flow:["G1: ORC가 origin 결합","Cdc6가 helicase 장착 → preRC","S: S-Cdk가 helicase 활성 → 복제 분기점","S-Cdk가 Cdc6 분해 → 새 preRC 불가","다음 G1에 Cdk 낮아져 다시 허가"],
 pts:[
  "**Licensing(G1)**: ORC + Cdc6 + helicase = **pre-replicative complex(preRC)**.",
  "**Firing(S)**: S-Cdk가 helicase를 활성화하고 동시에 Cdc6 분해 → 재복제 방지.",
  "Cdk가 낮으면 허가는 되지만 발화 불가, 높으면 발화는 되지만 재허가 불가 → **once and only once**.",
  "복제가 덜 됐거나 DNA 손상 → 신호가 **Cdc25 억제** → M-Cdk 억제 인산 유지 → M기 진입 차단(G2 정지).",
  "**Cohesin**: S기부터 자매 염색분체를 묶는 고리 → anaphase에 separase가 절단. **Condensin**: 각 염색분체를 감아 압축, M-Cdk가 활성화."
 ],
 tbl:{cap:"두 가지 고리 단백질", h:["","Cohesin","Condensin"], r:[["작용 위치","자매 염색분체 사이","각 염색분체 내부"],["역할","자매 결합 유지","염색체 응축"],["시기","S기 ~ anaphase","M기 진입 (M-Cdk 인산화)"],["제거","Separase 절단","M기 후 해제"]]},
 trap:["Cohesin(**사이**를 묶음) vs condensin(**자기 자신**을 압축).","재복제 방지의 핵심 = S-Cdk가 **Cdc6를 분해**."],
 src:"Ch18 Lecture 2: DNA replication starts in two steps · once and only once · cohesins and condensins"},

{id:"c18-m", ch:18, s:"M기·방추사·SAC", t:"M기: M-Cdk, 방추사, kinetochore, APC/C", en:"M phase and the spindle checkpoint",
 sum:"M-Cdk가 응축·방추사·핵막 붕괴를 일으킨다. 모든 kinetochore가 양극에 장력 있게 붙을 때까지 SAC가 APC/C를 막고, 해제되면 securin 분해 → separase가 cohesin을 잘라 anaphase가 시작된다.",
 flow:["M-Cdk 활성","Condensin(응축)·MAP(방추사)·lamin(핵막 붕괴) 인산화","Prometaphase: MT가 kinetochore 탐색·포획","양극 부착(bi-orientation) + 장력","SAC 해제 → APC/C 활성","Securin 분해 → separase → cohesin 절단 → anaphase","M cyclin 분해 → M-Cdk OFF → 핵막 재형성·세포질분열"],
 pts:[
  "M-Cdk 표적: **condensin**(응축), **microtubule-associated protein**(방추사 조립), **nuclear lamin·핵공 단백질**(핵막 붕괴), Cdc25/Wee1(양성 되먹임).",
  "**중심체 복제**: G1/S-Cdk·S-Cdk가 한 주기 한 번 복제 → M기에 분리되어 두 aster = 두 방추사 극.",
  "**방추사 MT 3종**: kinetochore MT(염색체 부착), **interpolar MT**(가운데서 겹쳐 모터로 안정화), **astral MT**(세포 피질로).",
  "무작위로 자라던 MT 중 반대 극에서 와서 겹친 것만 남는 **선택적 안정화**로 양극 방추사 형성(Ch17 동적 불안정성).",
  "단계: prophase → prometaphase(핵막 붕괴, 부착) → metaphase(적도판 정렬) → anaphase(A: 염색체가 극으로, B: 극이 멀어짐) → telophase(핵막 재형성) → cytokinesis. 세부는 Panel 18-1 자습.",
  "**장력(tension)**: 양쪽에서 당길 때만 생김 → 부착 안정화. 장력 없는 잘못된 부착은 풀렸다가 재시도.",
  "**Spindle assembly checkpoint**: 부착 안 된 kinetochore 하나가 '기다려' 신호 → APC/C 억제 → anaphase 없음.",
  "**Colchicine**: tubulin 중합 차단 → 방추사 실패 → SAC로 M기 정지. 씨없는 수박: colchicine으로 4배체 → 4n♀ × 2n♂ → 3배체(Ch19).",
  "SAC 실패 → 염색체 잘못 분리 → **aneuploidy**(암세포에 흔함).",
  "**APC/C의 두 표적**: securin(→ anaphase 시작) / M cyclin(→ 유사분열 종료). 같은 효소, 두 스위치. Cohesin 절단은 되돌릴 수 없어 모든 자매가 한꺼번에 분리."
 ],
 trap:["APC/C가 **직접** cohesin을 자르는 게 아니다: APC/C → securin 분해 → **separase**가 절단.","Kinetochore 쌍 중 한쪽 부착이 끊기면 → SAC 재가동 → anaphase 지연."],
 src:"Ch18 Lecture 2: M-Cdk drives entry · centrosome duplicates · bipolar spindle · kinetochores · tension · SAC · Think: colchicine · seedless watermelon · APC/C two targets"},

{id:"c18-cytokinesis", ch:18, s:"세포질분열", t:"세포질분열", en:"Cytokinesis",
 sum:"방추사가 분열면을 정하고, actin + myosin II 수축환이 조여 세포를 둘로 나눈다.",
 pts:[
  "분열구(cleavage furrow)는 **방추사 축에 수직**, 방추사가 위치를 결정.",
  "**Central spindle**(겹친 interpolar MT)이 수축환 단백질을 모으고 활성화.",
  "**수축환(contractile ring)** = actin filament + **myosin II**로 된 수축 띠(Ch17 근수축과 같은 원리, 비근육 버전).",
  "식물 세포는 벽 때문에 phragmoplast가 새 세포판(cell plate)을 안쪽부터 만든다(교과서 보충).",
  "M-Cdk가 꺼진 뒤(APC/C가 M cyclin 분해) 진행."
 ],
 trap:["수축환의 모터는 kinesin이 아니라 **myosin II**."],
 src:"Ch18 Lecture 2: Cytokinesis"},

{id:"c18-apoptosis", ch:18, s:"세포 사멸", t:"Apoptosis: 깔끔한 자살 프로그램", en:"Apoptosis",
 sum:"Procaspase로 저장된 caspase가 개시 → 실행 caspase 연쇄로 증폭되며 되돌릴 수 없다. 내인성(Bax/Bak → cytochrome c → apoptosome → caspase-9)과 외인성(Fas → DISC → caspase-8) 경로.",
 flow:["스트레스(DNA 손상) / Fas ligand","Bax·Bak 활성(Bcl2가 억제) / Fas death receptor","Cytochrome c 방출 / DISC 형성","Apoptosome → caspase-9 / caspase-8","실행 caspase","Lamin 등 절단 → 세포 해체 → 대식세포 포식"],
 pts:[
  "Caspase = 비활성 **procaspase**로 저장. 개시 caspase는 모이면 서로 절단·활성, 실행 caspase는 **lamin** 등 많은 단백질 절단. 증폭적·비가역적.",
  "**내인성**: 세포 내부 신호. Bax/Bak가 미토콘드리아 외막에서 **cytochrome c** 방출 → Apaf1과 **apoptosome** → **caspase-9**. **Bcl2**가 Bax/Bak 억제.",
  "**외인성**: 다른 세포의 신호. 살해 림프구의 **Fas ligand** → Fas death receptor → **DISC** → **caspase-8**.",
  "생존인자(survival factor)는 Bcl2 계열 항-apoptosis 단백질을 늘리거나 Bad를 억제(Akt, Ch16).",
  "**신경세포 경쟁**: 표적 조직이 내는 생존인자를 못 받은 과잉 뉴런은 apoptosis → 뉴런 수가 표적 크기에 자동으로 맞춰짐.",
  "부착 의존성: 기질에서 떨어진 상피세포는 apoptosis(anoikis) — integrin 신호(Ch20)."
 ],
 tbl:{cap:"괴사 vs 세포자멸", h:["","Necrosis","Apoptosis"], r:[["모양","부풀어 터짐","쭈그러짐, blebbing, 응축, 조각화"],["원형질막","파괴","온전"],["내용물","밖으로 유출","보존, 대식세포가 포식"],["염증","있음","없음"]]},
 trap:["cytochrome c → **caspase-9**(내인성), Fas → **caspase-8**(외인성).","Apoptosis는 **염증 없음**, necrosis는 염증."],
 src:"Ch18 Lecture 2: Necrosis vs apoptosis · caspase cascade · two pathways · neurons compete for survival factors"},

/* ======================= Ch.19 ======================= */
{id:"c19-sexrep", ch:19, s:"유성생식", t:"유성생식: 이배체와 반수체의 교대", en:"Sexual reproduction",
 sum:"감수분열로 반수체 생식세포를 만들고 수정으로 이배체를 회복한다. 생식계열만 감수분열하며, 매 세대 새로운 유전자 조합을 만든다.",
 pts:[
  "**무성생식**: 빠름, 부모 하나, 자손은 거의 동일(예: hydra 출아).",
  "**유성생식**: 느림, 부모 둘, 매 세대 새로운 대립유전자 조합 → **변하는 환경에서 유리**.",
  "**Germ line vs soma**: 생식계열 세포만 감수분열, 체세포는 유사분열.",
  "감수분열은 유사분열 장치(cohesin, kinetochore, separase)를 새로운 방식으로 재사용(Ch18)."
 ],
 trap:["체세포는 감수분열하지 않는다."],
 src:"Ch19 Part 1: Sexual reproduction alternates diploid and haploid cells"},

{id:"c19-meiosis", ch:19, s:"감수분열", t:"감수분열: 한 번 복제, 두 번 분열", en:"Meiosis",
 sum:"감수분열 I에서 상동염색체가 짝지어(이가염색체) 교차하고 분리되며 염색체 수가 절반이 된다. 감수분열 II는 복제 없는 유사분열처럼 자매가 분리된다. Cohesin은 두 단계로 제거된다.",
 flow:["S기 1회 복제","Prophase I: 상동 짝짓기(bivalent), DSB → 교차, synaptonemal complex","Metaphase I: 자매 kinetochore가 같은 극(mono-orientation)","Anaphase I: 팔 cohesin 절단 → 상동 분리","Meiosis II: 동원체 cohesin 절단 → 자매 분리","반수체 4개"],
 pts:[
  "Meiosis = '감소'(그리스어): 이배체 하나 → 반수체 핵 4개.",
  "**Bivalent** = 상동 2개 = 염색분체 4개.",
  "**교차(crossing-over)**: DNA 이중가닥 절단 → 상동을 주형으로 수선 → 조각 교환. DNA 수선 경로를 **일부러** 써서 모계·부계 유전자를 섞음.",
  "**Synaptonemal complex**: 교차가 끝날 때까지 상동을 지퍼처럼 붙들고 이후 떨어짐.",
  "**Chiasma**의 두 역할: ① 새로운 대립유전자 조합(다양성) ② anaphase I까지 상동을 물리적으로 연결.",
  "유사분열: 자매가 반대 극 → 자매 분리. **감수분열 I: 자매가 같은 극(mono-orientation)** → 상동 분리.",
  "**Cohesin 2단계 제거**: anaphase I에 **팔(arm) cohesin** 절단 → 상동 분리, **동원체(centromere) cohesin**은 보존 → anaphase II에 절단 → 자매 분리. 감수분열 II = 복제 없는 유사분열.",
  "**재조합 두 원천**: ① 독립 분리 — 각 상동쌍이 무작위로 배향, 2ⁿ 조합(사람 2²³ ≈ 840만) ② 교차.",
  "**비분리(nondisjunction)**: 상동 또는 자매가 안 갈라지면 이수성 배우자. 예: 21번 삼염색체 = 다운증후군. 난모세포 감수분열의 약 10%(정자는 훨씬 적음).",
  "**씨없는 수박**: 3배체 → 상동 3개가 2:1로 무작위 분리 → 정상 배우자 확률 ≈ 1/1,024 → 불임. 씨방만 2n 꽃가루 자극으로 열매가 됨. 4n♀ × 2n♂로 3배체 생산(반대 교배는 씨가 거의 안 생김).",
  "**수정**: 정자가 투명대(zona pellucida) 도달 → 난자 막과 융합 → **Ca²⁺ 파동**이 투명대를 굳혀 다른 정자 차단 → 이배체 접합자. 정자 둘이면 3배체 → 정상 발생 불가."
 ],
 tbl:{cap:"유사분열 vs 감수분열", h:["","유사분열","감수분열"], r:[["분열 횟수","1","2"],["딸세포","2","4"],["유전적으로 동일?","예","아니오"],["염색체 수","부모와 같음","부모의 절반"],["장소","체세포","생식세포"],["시기","평생","성적 성숙 후"],["역할","성장·수선","유성생식"]]},
 trap:["Anaphase I에 분리되는 것은 **상동**, anaphase II는 **자매**.","동원체 cohesin이 anaphase I에 함께 잘리면 자매가 일찍 흩어져 이수성 위험."],
 src:"Ch19 Part 1: Meiosis one replication two divisions · bivalents · crossing-over · synaptonemal complex · chiasmata · mono-orientation · cohesin two steps · reassortment · nondisjunction · watermelon · fertilization"},

{id:"c19-mendel", ch:19, s:"멘델 법칙", t:"멘델 법칙과 염색체 행동", en:"Mendel's laws",
 sum:"분리의 법칙(3:1, 1:2:1)과 독립의 법칙(9:3:3:1)은 감수분열 I의 상동 분리와 무작위 배향으로 설명된다.",
 pts:[
  "멘델: 완두 7형질, 자가수분으로 순종 확보, 붓으로 통제 교배, 한 번에 한 형질, 자손 수 세기 → 비율. F1에서 사라진 녹색이 F2에서 그대로 재등장 → **혼합설 반박**.",
  "**분리의 법칙**: 각 배우자는 대립유전자 하나만. YY × yy → F1 모두 Yy(황색) → F2 YY:Yy:yy = 1:2:1, 황:녹 = 3:1.",
  "용어: allele(유전자의 한 형태), homozygous(YY, yy), heterozygous(Yy), genotype(가진 대립유전자), phenotype(보이는 형질), dominant(이형접합에서 드러남).",
  "사람 적용: **알비노증** — 열성, 세대를 건너뜀. 사촌혼(빨간 선)은 같은 희귀 열성 대립유전자를 공유할 확률↑.",
  "**독립의 법칙**: YyRr → 배우자 YR, Yr, yR, yr 각 1/4 → 16 조합 → 9:3:3:1 = (3:1) × (3:1).",
  "염색체 근거: 분리 = anaphase I에 Y·y를 가진 상동이 갈라짐. 독립 = 각 상동쌍이 metaphase I에서 무작위 배향(YR/yr 또는 Yr/yR이 같은 확률).",
  "검정교배(test cross): 우성 표현형 × 열성 동형접합 → Yy이면 1:1(교과서 보충)."
 ],
 tbl:{cap:"자주 쓰는 비율", h:["교배","유전자형 비","표현형 비"], r:[["Yy × Yy","1 YY : 2 Yy : 1 yy","3 : 1"],["Yy × yy","1 Yy : 1 yy","1 : 1"],["YyRr × YyRr","—","9 Y_R_ : 3 Y_rr : 3 yyR_ : 1 yyrr"],["YyRr × yyrr","—","1 : 1 : 1 : 1"]]},
 trap:["9:3:3:1은 두 유전자가 **다른 염색체(또는 멀리)**에 있을 때만. 연관되면 깨진다.","확률 계산: 독립 사건은 곱한다(예: yyR_ = 1/4 × 3/4 = 3/16)."],
 src:"Ch19 Part 1: Mendel · law of segregation · albinism · dihybrid cross · chromosome behavior explains Mendel's laws"},

{id:"c19-linkage", ch:19, s:"연관·돌연변이", t:"연관과 돌연변이의 종류", en:"Linkage and mutations",
 sum:"같은 염색체의 가까운 유전자는 함께 유전되고, 멀수록 교차로 자주 재조합된다. 기능상실은 대개 열성, 기능획득은 대개 우성이다.",
 pts:[
  "**연관(linkage)**: 가까우면 거의 재조합되지 않아 함께 유전. 멀면 자주 재조합되어 독립처럼 행동. **재조합 빈도 ∝ 거리** → 유전자 지도.",
  "**기능상실(loss of function)**: 대개 **열성**(정상 사본 하나로 충분). 예외 = **dominant negative**(돌연변이 산물이 정상 산물까지 방해, 예: 콜라겐 삼중나선 — OI, Ch20).",
  "**기능획득(gain of function)**: 활성↑ 또는 잘못된 시간·장소 → 대개 **우성**.",
  "누구나 열성 대립유전자를 숨긴 보인자: 청각장애 ~1/4,000 출생, 보인자 ~1/30."
 ],
 trap:["Dominant negative는 '기능상실인데 우성'인 예외.","재조합 빈도가 작을수록 **가깝다**."],
 src:"Ch19 Part 2: Linked genes · Mutations: loss or gain of function"},

{id:"c19-tools", ch:19, s:"유전학 도구", t:"도구로서의 유전학", en:"Genetics as a tool",
 sum:"정유전학은 무작위 돌연변이 → 표현형 → 유전자, 역유전학은 유전자 → 표현형. ts 돌연변이는 필수 유전자를, 상보성 검정은 같은 유전자인지를 알려준다.",
 pts:[
  "**Forward genetics**: 무작위 돌연변이 유발 + 표현형 스크린 → 원인 유전자 찾기.",
  "**Reverse genetics**: 알고 있는 유전자를 knockout, RNAi, CRISPR로 망가뜨려 표현형 관찰.",
  "**조건부(ts) 돌연변이**: 허용 온도(23°C)에선 작동, 제한 온도(36°C)에선 실패 → 없애면 죽는 **필수 유전자**도 연구 가능. 효모 cdc 유전자를 이렇게 발견(Hartwell, Ch18).",
  "**상보성 검정**: 같은 표현형의 두 열성 돌연변이를 교배 → 자손 정상 = **다른 유전자**(상보), 자손 돌연변이 = **같은 유전자**. 예: 알비노 두 계통 → 색소 있는 자손 → 서로 다른 유전자."
 ],
 trap:["상보성 검정에서 '정상 자손'이 나오면 **다른** 유전자(헷갈리기 쉬움).","ts 돌연변이는 필수 유전자 연구용."],
 src:"Ch19 Part 2: random mutagenesis · forward vs reverse · conditional mutants · complementation test"},

{id:"c19-human", ch:19, s:"인간 유전학", t:"인간 유전학: SNP, haplotype, GWAS", en:"Human genetics",
 sum:"SNP는 흔하고 대부분 무해하며 이웃 SNP와 haplotype block으로 함께 유전된다. 질환과 함께 다니는 SNP를 찾는 GWAS는 흔한 질병에, 시퀀싱은 드문 대효과 변이에 쓴다.",
 pts:[
  "다형성 종류: **SNP**(단일염기), 작은 indel, **CNV**(복제수 변이).",
  "이웃한 SNP는 **haplotype block**으로 함께 유전(교차가 드문 구간).",
  "**ABCC11** SNP: 마른/젖은 귀지와 체취 결정. 한국인은 거의 모두 마른 귀지. 기후에 의한 자연선택 추정.",
  "**단일유전자(monogenic)**: 드물고 심함, ~3,000 질환. **다유전자(polygenic)**: 흔함, 여러 유전자 + 환경. 사촌혼이 흔한 지역에서 선천성 질환 많음.",
  "**GWAS**: 질환과 함께 다니는 SNP는 원인 돌연변이 근처에 있음. 예: 노인성 황반변성(AMD) — ~100,000 SNP, 146명 → **CFH** 유전자.",
  "흔한 SNP는 효과가 작고, 드문 de novo 변이(예: 자폐)는 효과가 커서 **exome/genome sequencing**으로 찾는다."
 ],
 trap:["GWAS의 SNP는 대개 원인 자체가 아니라 원인 근처의 **표지(marker)**."],
 src:"Ch19 Part 2: polymorphisms in linked blocks · ABCC11 · rare vs common · GWAS · AMD/CFH"},

/* ======================= Ch.20 ======================= */
{id:"c20-tissues", ch:20, s:"조직의 두 설계", t:"조직을 만드는 두 가지 방식", en:"Two ways to build a tissue",
 sum:"결합조직은 기질(matrix)이 하중을 지고, 상피는 세포와 접합이 하중을 진다. 둘 다 섬유가 세포골격과 연결된다는 원리는 같다.",
 pts:[
  "약 200가지 세포 유형 → 4가지 기본 동물 조직: **상피, 결합조직, 근육, 신경**. 조직 = 비슷한 세포의 협력, 기관 = 여러 조직의 조합.",
  "**결합조직**: 세포는 드문드문, 기질이 많음 → 기질이 하중. 기질 생산 세포: fibroblast, osteoblast, chondrocyte. 뼈·힘줄·연골·각막은 같은 재료의 다른 레시피.",
  "**상피**: 빽빽한 세포층 → **세포 접합**이 하중.",
  "공통 원리: 세포 밖 섬유가 막 단백질을 통해 세포골격과 이어짐."
 ],
 trap:["'누가 하중을 지나?' — 결합조직=기질, 상피=접합."],
 src:"Ch20 Part 1: Cells are organized into tissues · Two ways to build a tissue · Connective tissue is mostly ECM"},

{id:"c20-ecm", ch:20, s:"ECM·콜라겐·integrin", t:"세포외기질: 콜라겐, fibronectin, integrin, GAG", en:"Extracellular matrix",
 sum:"콜라겐은 당기는 힘(장력)을, GAG 젤은 누르는 힘(압축)을 견딘다. Fibronectin이 콜라겐과 integrin을 잇고, integrin은 actin과 연결된 양방향 스위치다.",
 flow:["Collagen","Fibronectin","Integrin (막)","Adaptor","Actin 세포골격"],
 pts:[
  "**콜라겐**: 세 사슬 → 삼중나선 → fibril → fiber. Gly-X-Y 반복(작은 Gly가 나선 안쪽).",
  "**Procollagen**의 양 끝(propeptide)은 **분비 후 세포 밖에서** 절단 → 그제야 fibril 자가조립. 이유: 세포 안에서 fibril이 생기면 세포가 망가진다.",
  "Fibroblast가 분비한 콜라겐을 당겨 방향을 정함: 직각 층(올챙이 피부 합판 구조)은 여러 방향의 힘에 저항. 힘줄은 한 방향으로 정렬.",
  "**Fibronectin**: collagen 결합 부위 + integrin 결합 부위(RGD)를 가진 연결 단백질.",
  "**Integrin**: 막관통 αβ 이량체, 바깥 기질 ↔ 안쪽 actin 연결. 어느 쪽에서 결합해도 활성화되는 **양방향 스위치**.",
  "**Outside-in**: 기질 결합 → 세포 안 신호 → 생존·분열. **Inside-out**: 세포 안 신호 → integrin ON → 기질을 붙잡음(백혈구가 혈관 밖으로 나갈 때).",
  "**부착 의존성**: 떨어진 세포는 apoptosis(Ch18). 암세포는 부착 없이도 생존.",
  "**GAG**: 음전하 반복 이당류 → 양이온·물을 끌어 큰 부피의 수화 젤(예: 관절액의 hyaluronan). **Proteoglycan** 젤은 압축에 저항. 연골 = collagen + aggrecan 젤."
 ],
 tbl:{cap:"콜라겐 합성 단계별 질환", h:["단계","결함","질환","증상"], r:[["Pro 수산화 (ER)","Vitamin C 결핍 (hydroxylase 보조인자)","괴혈병 (Scurvy)","약한 나선 → 잇몸 출혈, 상처 회복 지연"],["삼중나선 (Gly-X-Y)","COL1A1/2의 Gly 치환","골형성부전증 (OI)","한 사슬 이상이 나선 전체를 망침 → 잘 부러지는 뼈 (dominant negative)"],["Propeptide 절단","Procollagen N-proteinase","Ehlers–Danlos (EDS)","늘어나는 피부, 헐거운 관절"],["Lys 수산화","Lysyl hydroxylase","EDS","같음"],["Fibril 조립","Type V (COL5A1/2) 또는 III","EDS","같음"]]},
 trap:["장력 = **collagen**, 압축 = **GAG/proteoglycan**.","OI는 약한 삼중나선(뼈), EDS는 처리·조립 결함(피부·관절)."],
 src:"Ch20 Part 1 v2: Collagen · cells organize collagen · collagen diseases table · fibronectin · integrins · outside-in/inside-out · GAGs · proteoglycan gels"},

{id:"c20-epithelia", ch:20, s:"상피와 극성", t:"상피: 모양과 극성", en:"Epithelia and polarity",
 sum:"모든 상피는 기저막(basal lamina) 위에 앉고, 내강을 향한 apical 면과 기저막 쪽 basal 면이 다른 일을 한다.",
 pts:[
  "모양: **columnar**(장 상피), **squamous**(혈관·폐), **cuboidal**(신세관), **stratified**(피부 표피).",
  "**Apical**: 내강을 향한 자유면. **Basal**: 기저막에 부착.",
  "장 상피: **흡수세포**는 위쪽 microvilli로 영양분을 흡수해 아래로 내보냄. **Goblet cell**은 apical 쪽으로 점액 분비.",
  "질문: 무엇이 두 면을 분리하나? → tight junction(다음 섹션)."
 ],
 trap:["피부 표피 = stratified, 장 = columnar."],
 src:"Ch20 Part 1: Epithelia come in several shapes · polarized sheets · absorptive and goblet cells"},

{id:"c20-junctions", ch:20, s:"세포 접합", t:"세포 접합: 봉인·고정·연결", en:"Cell junctions",
 sum:"Tight junction은 봉인과 울타리, adherens junction·desmosome은 cadherin으로 세포끼리, hemidesmosome·focal adhesion은 integrin으로 기질에 고정, gap junction은 세포질을 잇는다.",
 pts:[
  "기능별 분류: anchoring(고정), occluding(봉인), channel-forming(통로), signal-relaying.",
  "**Tight junction**: claudin·occludin 봉인 가닥. ① **봉인**: 세포 사이로 새지 않음(tracer를 apical·basal 어느 쪽에 넣어도 접합에서 멈춤) — claudin 종류가 통과 이온 선택 ② **울타리(fence)**: 막단백질이 자기 면에 머묾.",
  "울타리가 무너지면(장 흡수세포) apical·basal 수송체가 섞여 **한 방향 영양분 수송 불가**.",
  "**Cadherin**: 같은 것끼리 결합(homophilic, E-cad ↔ E-cad), **Ca²⁺ 필요**(제거하면 세포가 떨어짐), 안쪽은 linker로 세포골격 연결.",
  "**Adherens junction**: cadherin + **actin**, tight junction 바로 아래 **adhesion belt**. Myosin이 띠를 조이면 상피판이 휘어 관을 만듦 → **신경관, 안배(eye cup)**. 실패 시 신경관 결손.",
  "**Cadherin 교체**: 신경관이 피부 외배엽과 cadherin을 바꿔 분리. Neural crest는 N-cadherin을 잃고 상피를 떠나 이동(**EMT**). 암세포의 E-cadherin 상실 → 침윤.",
  "**Desmosome**: cadherin + **keratin**, 세포–세포 리벳(피부, 심근). 자가항체 → pemphigus.",
  "**Hemidesmosome**: integrin + **keratin**, 상피를 기저막에 고정. keratin·고정 단백질 돌연변이 → 가벼운 마찰에 벗겨짐.",
  "**Gap junction**: connexon(connexin 6개) 통로 → 이온, 당, **cAMP** 통과, 단백질·핵산은 차단. 심근 동시 박동, 전기 시냅스. **조절 가능**: dopamine 처리 후 dye가 한 세포에 머묾(통로 닫힘)."
 ],
 tbl:{cap:"접합 정리 (규칙: 세포–세포 = cadherin, 세포–기질 = integrin)", h:["접합","부착 단백질","연결","세포골격"], r:[["Tight junction","Claudin, occludin","세포–세포 (봉인)","—"],["Adherens junction","Cadherin","세포–세포","Actin"],["Desmosome","Cadherin","세포–세포","Keratin (IF)"],["Focal adhesion","Integrin","세포–기질","Actin"],["Hemidesmosome","Integrin","세포–기질","Keratin (IF)"],["Gap junction","Connexin (connexon)","세포질 통로","—"]]},
 trap:["Desmosome(cadherin) vs hemidesmosome(integrin): 이름은 비슷하지만 부착 단백질이 다르다. 둘 다 keratin.","Adherens(actin) vs desmosome(keratin): 같은 cadherin, 다른 섬유."],
 src:"Ch20 Part 1 v2: Junctions grouped by job · tight junction tracer · seal and fence · cadherins · adherens belt · neural tube · neural crest · desmosomes · hemidesmosomes · gap junctions · dopamine"},

{id:"c20-renewal", ch:20, s:"줄기세포·조직 재생", t:"조직 유지와 줄기세포", en:"Stem cells and tissue renewal",
 sum:"조직은 세포 교신·선택적 부착·세포 기억으로 질서를 유지하며, 탄생 = 죽음의 균형으로 재생된다. 줄기세포는 자기재생 + 분화, 전구세포가 출력을 증폭한다.",
 flow:["Crypt 바닥 Lgr5⁺ 줄기세포 (Wnt ON)","전구세포가 분열하며 위로 이동","Villus에서 분화 (Wnt OFF)","Villus 끝에서 탈락 (3–6일)"],
 pts:[
  "같은 유전체, 다른 세포 → 차이는 **어떤 유전자를 켜느냐**.",
  "**조직 질서의 3요소**: ① 세포 교신(이웃 감지) ② 선택적 부착(cadherin, 같은 것끼리) ③ 세포 기억(발현 패턴이 딸세포로 전달). + 분열 = 죽음(apoptosis, 탈락) 균형.",
  "교체 속도: 장 상피 **3–6일**, 적혈구 **약 4개월**, 간세포 드물게(손상 시 재생), 대부분 뉴런 **평생**.",
  "재생 방식: 상시 줄기세포(장, 피부, 혈액) / 필요 시 성숙세포가 다시 분열(간) / 거의 없음(뉴런, 심근).",
  "**줄기세포**: 말단분화되지 않았고 평생 분열 가능, 딸세포는 줄기세포로 남거나 분화로 진행. **말단분화 세포**: 특수 기능, 더 이상 분열 안 함(G0).",
  "**전구세포(precursor)**가 몇 번 분열해 출력 증폭: n회 → 2ⁿ(5회 → 32). 줄기세포는 드물게 분열 → 돌연변이 누적이 적음. 수십 년 돌연변이를 품을 수 있는 건 줄기세포.",
  "**장 crypt**: 바닥의 Wnt → 분열 유지, 위쪽 Wnt 없음 → 분화. Wnt가 계속 켜지면? → APC 상실 → 대장암(Part 3).",
  "**Lgr5⁺ 줄기세포 하나 + niche 신호(Wnt, EGF) + 기저막 젤 → crypt–villus organoid**. Lineage tracing: 표지한 줄기세포 하나의 자손이 crypt 전체를 채움. **Niche** = 줄기세포를 줄기세포로 유지하는 국소 신호와 기질(기저막 포함).",
  "**표피**: 기저층 줄기세포 → 위로 → 꼭대기에서 keratin 가득한 죽은 세포 탈락.",
  "**조혈모세포(HSC)**: 골수, multipotent → 모든 혈구. 실험(Till & McCulloch, 1961): 방사선 조사 쥐 + 소수 골수세포 → 비장 집락(각각 세포 하나에서) 안에 여러 혈구(→ **다능성**), 집락 세포가 다른 쥐에서 새 집락(→ **자기재생**).",
  "임상: 골수이식(가장 오래된 줄기세포 치료), 피부(화상), 각막. 면역 적합성·윤리 고려. '줄기세포 클리닉' 상당수 미검증.",
  "**E. Donnall Thomas**(1990 노벨상): 일란성 쌍둥이 골수는 거부 없이 생착했지만 백혈병 재발 → 너무 같은 골수는 암을 공격하지 못함 → **graft-versus-leukemia** 단서, HLA 매칭이 동종이식의 열쇠.",
  "**베를린 환자**(Timothy Ray Brown): CCR5Δ32 동형접합 공여자 HSC 이식 → CCR5 없는 면역계로 교체 → 항바이러스제 중단 후에도 HIV 없음(2009 NEJM)."
 ],
 tbl:{cap:"조직별 교체 속도", h:["조직","교체","방식"], r:[["장 상피","3–6일","상시 줄기세포 (crypt)"],["적혈구","약 4개월","상시 줄기세포 (골수 HSC)"],["간세포","드묾, 손상 시 재생","성숙세포가 재진입"],["대부분 뉴런","평생","거의 재생 없음"]]},
 trap:["HSC 실험: 집락 안 **여러 혈구** = 다능성, **2차 이식에서 새 집락** = 자기재생.","Niche에는 신호뿐 아니라 **기질(기저막)**도 포함."],
 src:"Ch20 Part 2: tissue order · renewal rates · stem cells · precursors amplify · gut crypt · Wnt · Lgr5 organoid · epidermis · HSC · spleen colony · Thomas · Berlin patient"},

{id:"c20-pluripotent", ch:20, s:"ES·iPS·오가노이드", t:"만능줄기세포와 오가노이드", en:"ES cells, iPS cells, organoids",
 sum:"ES 세포와 iPS 세포는 pluripotent. iPS는 Oct4·Sox2·Klf4·Myc 네 전사인자로 환자 체세포를 되돌린 것이다. 만능세포는 배아처럼 스스로 접혀 오가노이드를 만든다.",
 pts:[
  "**ES 세포**: 초기 배아에서 유래, 배양에서 무한 증식, 모든 체세포로 분화(**pluripotent**). 한계: 인간 배아 필요, 환자와 면역 불일치.",
  "**복제(cloning)**: 둘 다 체세포 핵 이식(SCNT)에서 출발. **생식적 복제**: 배아를 자궁에 → 복제 동물(Dolly, 1996; Wilmut 1997). **치료적 복제**: ES 세포만 얻어 환자 맞춤 세포.",
  "Dolly: 성체 체세포 핵도 개체 전체를 만들 수 있다 → 분화는 유전체 손실이 아니다.",
  "**iPS 세포**: 피부 fibroblast + **Oct4, Sox2, Klf4, Myc** → pluripotent. Yamanaka는 후보 24개 → 10개 → 4개로 좁힘(Fbx15 리포터 G418 저항 집락).",
  "의미: **세포 기억은 되돌릴 수 있다**, 전사인자가 정체성을 정한다. 장점: 배아 불필요, 면역 거부 없음. 주의: **Myc는 종양유전자** → 종양 위험.",
  "**오가노이드**: 3D 미니 기관. 배아처럼 스스로 상피판을 접어 형성(optic cup, 2011 Nature 'retina in a dish'). 레시피 = 배아 신호를 올바른 순서로.",
  "뇌 외에도 장·간·신장·폐 오가노이드. 환자 세포 → 질병 모델: 뇌 오가노이드로 소두증 모델(Lancaster 2013). 압박(confinement)으로 이식 가능한 크기의 장 오가노이드, 장신경계까지 형성(2026)."
 ],
 tbl:{cap:"분화능 (potency)", h:["분화능","만드는 것","예"], r:[["Totipotent","개체 전체 + 태반","수정란"],["Pluripotent","모든 체세포 유형","ES, iPS 세포"],["Multipotent","한 조직 내 여러 유형","조혈모세포"],["Unipotent","한 유형","표피 기저세포 (대부분)"]]},
 trap:["ES/iPS는 **pluripotent**(태반 불가), 수정란만 **totipotent**.","iPS 4인자 중 종양 위험 = **Myc**."],
 src:"Ch20 Part 2: ES cells · therapeutic vs reproductive cloning · Dolly · iPS · Yamanaka figure · potency · organoids · microcephaly · gut organoids"},

{id:"c20-cancer", ch:20, s:"암세포·전이·진화", t:"암: 규칙을 벗어난 세포 하나", en:"Cancer cells, metastasis, and tumor evolution",
 sum:"암세포는 지나치게 증식하고 기저막을 넘어 침윤한다. 암 사망의 대부분은 전이 때문이다. 정상 돌연변이 속도로는 부족해 유전체 불안정성이 필요하고, 돌연변이와 선택이 반복되며 종양이 진화한다.",
 flow:["돌연변이 (드라이버 1개)","증식 이점","클론 확장","세포 수 증가 → 다음 돌연변이","유전체 불안정성이 가속","기저막 침윤 (악성)","혈관 진입 → 전이 (1/1000 미만 성공)"],
 pts:[
  "**양성(benign)**: 자라지만 제자리에 머묾 → 수술로 대개 완치. **악성(malignant)**: 주변 조직을 침윤하고 퍼짐(**전이, metastasis**).",
  "악성의 첫 관문 = **기저막(basal lamina)**을 뚫는 것 (Part 1 연결).",
  "**전이가 암 사망의 대부분**. 그러나 매우 비효율적: 혈류에 들어간 세포 중 **1000개 중 1개 미만**만 전이 병소를 만든다. **E-cadherin 상실**이 세포를 떼어낸다(EMT, Part 1 연결).",
  "**암은 노화의 병**: 평생 약 **10¹⁶번** 세포분열, 한 분열에서 특정 유전자가 돌연변이될 확률 약 **10⁻⁶**. 한 번의 돌연변이로 충분하면 발생률이 나이에 정비례(직선)해야 하지만, 실제로는 **나이의 약 6제곱**으로 증가 → Armitage & Doll(1954): **6–7단계**의 돌연변이가 필요.",
  "**유전체 불안정성**: 정상 돌연변이율로는 드라이버 여러 개를 모으기 어렵다 → 안전장치가 고장 나야 한다. 복제(정확한 polymerase·교정) / 수선(mismatch repair, 이중가닥 절단 수선) / 체크포인트(DNA 손상 시 정지) / 유사분열(SAC·cohesin·separase) / 정상 분리. 유전 예: **BRCA1/2** 수선 결함 → 유방암·난소암 위험.",
  "암세포 핵형: 색이 섞인 염색체(**전좌**), 여분·결손 사본(**이수성**) → 체세포에서 일어난 비분리 (Ch19 연결).",
  "**종양은 돌연변이 + 선택으로 진화**: 변이(돌연변이) → 성장 이점(선택) → 클론 확장 → 세포가 많아져 다음 돌연변이 → 완전 악성까지 반복 (체내의 다윈 진화).",
  "**종양은 늦게 발견된다**: 만져지는 가장 작은 종양 ≈ **10⁹ 세포(약 1 cm)** = 이미 약 **30회 배가**. 그래서 **검진**(대장내시경, 유방촬영술)으로 용종·작은 종양을 일찍 찾는다."
 ],
 tbl:{cap:"유전체 불안정성의 원인 = 고장 난 안전장치", h:["불안정성 원인","고장 난 안전장치 (Ch18·Ch6)"], r:[["DNA 복제 결함","정확한 polymerase, 교정(proofreading)"],["DNA 수선 결함","Mismatch repair, 이중가닥 절단 수선"],["체크포인트 결함","DNA 손상 시 정지"],["유사분열 오류","Spindle checkpoint, cohesin, separase"],["비정상 염색체 수","올바른 분리"]]},
 trap:["양성 vs 악성의 기준은 크기가 아니라 **침윤(기저막 통과)** 여부.","발생률이 나이에 **비례**가 아니라 **거듭제곱(약 6제곱)**으로 증가 → 여러 단계가 필요하다는 증거.","전이는 흔한 사망 원인이지만 과정 자체는 **비효율적**(1/1000 미만)."],
 src:"Ch20 Part 3: benign vs malignant · metastasis · disease of old age (Armitage & Doll) · genetic instability · karyotype · tumor evolution · found late"},

{id:"c20-cancergenes", ch:20, s:"종양유전자·종양억제유전자", t:"암 유전자: 고장 난 가속 페달과 브레이크", en:"Oncogenes and tumor suppressor genes",
 sum:"원종양유전자가 기능획득 돌연변이로 종양유전자가 되면 한 사본으로 충분하다(우성). 종양억제유전자는 두 사본을 모두 잃어야 한다(열성, two-hit). 대표가 Ras(인간 암의 30%)와 p53(약 절반)이다.",
 flow:["원종양유전자 (정상 가속 페달)","점 돌연변이 · 증폭 · 재배열","종양유전자 (항상 ON, 한 사본으로 충분)","+ 종양억제유전자 1차 타격 (유전 또는 체세포)","2차 타격 (상실·결실·돌연변이·침묵화)","브레이크 완전 소실"],
 pts:[
  "**종양유전자(oncogene)** = 눌린 채 고정된 가속 페달: 돌연변이 사본 **하나로 충분** → **우성**, 기능획득(GOF).",
  "**종양억제유전자(tumor suppressor)** = 고장 난 브레이크: **두 사본 모두** 잃어야 → **열성**, 기능상실(LOF). (Ch19: GOF → 우성, LOF → 열성)",
  "**원종양유전자 → 종양유전자** 세 가지 기능획득: **점 돌연변이**(Ras 항상 ON) / **증폭**(HER2, 유방암) / **재배열**(Bcr-Abl, 만성골수성백혈병 CML). 결과는 모두 활성 증가, 단백질 증가, 또는 새 단백질.",
  "**Two-hit**: 2차 타격 방식 = 염색체 전체 상실 · 결실 · 돌연변이 · 후성유전적 침묵화. **유전성 망막모세포종**: 모든 세포에 이미 한 타격 → **양쪽 눈, 어린 나이**. **산발성**: 한 세포에 두 타격 필요 → **한쪽 눈, 늦게**.",
  "**암 돌연변이가 노리는 핵심 경로**: 증식(Rb 경로, Ch18) · DNA 손상 반응(p53 → p21, Ch18) · 생존(apoptosis 차단, 예: Bcl2 과활성, Ch18) · 성장(세포가 커지고 영양소를 더 흡수).",
  "**Ras는 스위치, 암은 그것을 ON에 끼운다**: RTK → adaptor → Ras-GEF → Ras-GTP(ON). 정상이면 Ras가 스스로 GTP를 가수분해(Ras-GAP이 도움) → OFF. 인간 암의 **30%**가 Ras 활성화 돌연변이 → **GTPase 활성 파괴** → 스스로 꺼지지 못함. 활성이 늘어나므로 한 사본으로 충분(우성).",
  "**p53은 손상된 세포가 DNA를 복제하기 전에 멈춘다**: DNA 손상 → kinase가 p53 인산화 → 분해 안 되고 축적 → **p21** 전사 → p21이 G1/S-Cdk·S-Cdk 억제 → G1 정지·수선. 인간 암의 **약 절반**이 p53 돌연변이.",
  "**p53이 없으면** 손상된 DNA를 그대로 복제 → 돌연변이·염색체 손상 누적 → 유전체 불안정성을 키운다. 생각해 볼 것: p53 결손 종양은 방사선에 어떻게 반응할까? (손상을 받아도 멈추거나 죽지 않음)"
 ],
 tbl:{cap:"원종양유전자를 종양유전자로 바꾸는 세 가지 변화", h:["변화","예","결과"], r:[["점 돌연변이","Ras","항상 ON (GTPase 상실)"],["유전자 증폭","HER2 (유방암)","단백질 과다"],["염색체 재배열","Bcr-Abl (CML)","새 융합 단백질"]]},
 trap:["Ras 돌연변이는 **GTPase 활성 상실** → 꺼지지 못함. 'Ras가 GTP를 못 붙잡는다'가 아님.","유전성 망막모세포종도 세포 수준에서는 **열성**(두 사본 상실 필요), 가계 수준에서는 우성처럼 보인다.","Ras ≈ 30%, p53 ≈ 50%: 숫자 혼동 주의."],
 src:"Ch20 Part 3: two classes of cancer genes · proto-oncogene → oncogene · two hits (retinoblastoma) · core pathways · Ras switch · p53"},

{id:"c20-colon", ch:20, s:"대장암·APC·Wnt", t:"대장암: Wnt가 꺼지지 않을 때", en:"Colorectal cancer: APC, β-catenin, and stepwise progression",
 sum:"장을 재생시키는 Wnt 신호가 APC 상실로 꺼지지 않으면 대장암의 첫 단계가 된다. 대장암은 APC → Ras → p53 순서로 수십 년에 걸쳐 진행하므로 용종 단계에서 제거해 예방할 수 있다.",
 flow:["정상 상피","APC 상실 → 작은 용종","Ras 활성화 → 큰 용종","p53 상실 → 침윤성 암","(수십 년, 드라이버 하나씩)"],
 pts:[
  "**APC는 Wnt 경로를 꺼둔다**: Wnt가 없으면 APC 복합체가 **β-catenin**을 분해. **APC 상실** → β-catenin 안정 → Wnt 표적 유전자 ON → 증식. 줄기세포 신호가 **영원히 꺼지지 않는 것** (Part 2 질문의 답).",
  "**가족성 선종성 용종증(FAP)**: APC 한 사본을 물려받음 → 모든 대장 세포가 이미 1타격 → 많은 세포에서 2차 타격 → **수천 개의 용종**. 용종 하나 = 너무 많은 crypt. 망막모세포종과 같은 논리.",
  "**단계적 진행**: 정상 상피 → APC 상실(작은 용종) → Ras 활성화(큰 용종) → p53 상실(침윤성 암). **수십 년**이 걸리며 드라이버가 하나씩 쌓인다.",
  "**예방**: 대장내시경에서 용종을 떼어낸다 (암이 되기 전에 단계를 끊음).",
  "**Wnt 경로는 양쪽 끝 어디서든 고장 날 수 있다**: β-catenin 기능획득(분해 저항) 또는 APC 기능상실 → 결과는 같다(Wnt ON).",
  "한 줄 요약: **장 상피를 재생시키는 Wnt 신호가, APC를 잃으면 대장암을 일으킨다** (Ch20 전체를 꿰는 실)."
 ],
 tbl:{cap:"대장암의 핵심 유전자: 가속 페달 둘, 브레이크 셋", h:["유전자","분류","돌연변이의 결과"], r:[["Ras","원종양유전자","항상 활성 → 지속적 성장 신호"],["β-catenin","원종양유전자","분해 저항 → Wnt 경로 ON"],["APC","종양억제유전자","crypt에서 과다 증식"],["p53","종양억제유전자","DNA 손상 세포가 계속 분열"],["Brca1, Brca2","종양억제유전자","손상 DNA가 수선되지 않음"]]},
 trap:["APC는 **종양억제유전자**, β-catenin은 **원종양유전자**: 같은 경로, 반대 방향의 돌연변이.","진행 순서 **APC → Ras → p53** (작은 용종 → 큰 용종 → 침윤)."],
 src:"Ch20 Part 3: APC keeps Wnt off · FAP · stepwise progression · cancer-critical genes in colorectal cancer"},

{id:"c20-cancerprev", ch:20, s:"암 위험·예방·치료", t:"암의 위험 요인, 예방, 면역치료", en:"Cancer risk, prevention, statistics, and immunotherapy",
 sum:"흡연이 가장 큰 단일 위험 요인이고, 감염(H. pylori, B형간염, HPV)은 백신·치료로 줄일 수 있다. 유전자는 그대로인데 한국의 암 순위는 24년 사이 뒤집혔다. 생존을 가르는 것은 암 종류보다 전이 여부다.",
 pts:[
  "**흡연**: 미국 30세 이상 성인에서 가장 큰 단일 요인, 다른 요인과 비교 불가(AACR 2022). 한국 남성 기여위험도 2009 → 2015: 감염 24.5% → 약 12%(▼), 흡연 20.9% → 약 23%(▲) → **6년 사이 역전**. H. pylori 제균과 B형간염 백신이 감염 기여를 절반으로 낮췄다.",
  "**생활습관**: 미국 암의 약 **1/5**이 과체중·비만, 신체활동 부족, 나쁜 식이, 과음 때문. 식이: 섬유질 30 g↑, 과일·채소 400 g↑, 적색육 주 350–500 g 이하, 가공육 최소화. 규칙적 활동은 9종 암 위험↓, 음주는 6종 암 위험↑(적을수록 좋다).",
  "**HPV 백신**: 암을 일으킬 수 있는 HPV **13종**, Gardasil 9는 그중 7종 포함 9종을 막음. 9–45세 남녀, 15세 미만 2회·15세 이상 3회. 영국 12–13세 접종군에서 자궁경부암 **87% 감소**(Falcaro, Lancet 2021). 기전: **E6 → p53 분해, E7 → Rb 불활성화** (Ch18 연결).",
  "**한국 암 발생 순위 1999 → 2023**: 위암 1→5위, 간암 2→7위, 자궁경부암 3→11위(▼: 제균·검진·염장식품 감소, B형간염 백신·항바이러스, HPV 백신·세포검사). 전립선암 9→1위(남성), 유방암 5→4위(▲: 고령화·서구화 식습관·비만·출산력 변화·검진). 전립선암 발생자 1,454명 → 22,640명(**15.6배**). 내려간 암 = 환경요인 제거, 올라간 암 = 고령화가 드러낸 결과.",
  "**발생 순위 ≠ 위험 순위**: 5년 상대생존율(2019–2023) 갑상선 100.2%, 전립선 96.9%, 유방 94.7%, 위 78.6%, 폐 42.5%, 간 40.4%, 췌장 17.0%. 병기별: 국한 92.7% · 국소 진행 75.6% · **원격 전이 27.8%**. 췌장암은 48.5%가 이미 원격 전이로 발견, 그 경우 생존율 2.4%. 폐암 16.6% → 42.5%(2001–05 대비)로 개선 가능.",
  "**면역관문 억제제**: T세포의 억제 분자를 막는 항체로 면역의 브레이크를 푼다. 작동 이유: 돌연변이가 암세포를 **이물처럼** 보이게 함 → **돌연변이가 많은 종양일수록 잘 반응**. 2018 노벨상: Allison(**CTLA-4**), Honjo(**PD-1**)."
 ],
 tbl:{cap:"한국 암 발생 순위 변화 (1999 → 2023)", h:["암종","1999","2023","무엇이 바뀌었나"], r:[["위암","1위","5위 ▼","H. pylori 제균·검진·염장식품 감소"],["간암","2위","7위 ▼","B형간염 백신·항바이러스 치료"],["자궁경부암","3위","11위 ▼","HPV 백신·세포검사 (여성)"],["전립선암","9위","1위 ▲","고령화·식습관 서구화·비만 (남성)"],["유방암","5위","4위 ▲","출산력 변화·비만·검진"]]},
 trap:["HPV: **E6 → p53**, **E7 → Rb** (짝 바꿔 내는 문제 주의).","생존을 가르는 것은 암 **종류**보다 **전이 여부**(국한 92.7% vs 원격 27.8%).","CTLA-4 = Allison, PD-1 = Honjo."],
 src:"Ch20 Part 3: risk factors (AACR 2022, 국가암정보센터) · risk reduction · HPV vaccine · 국가암등록통계 2023 · survival · immune checkpoint · Chapter 20 summary"}
];

/* 단원을 가로지르는 연결 (a → b) */
const LINKS = [
 {a:"c16-ip3", b:"c17-muscle", w:"Ca²⁺ 신호가 troponin을 통해 근수축을 켠다 (평활근은 calmodulin)"},
 {a:"c16-rtk", b:"c17-actin", w:"Rho·Rac·Cdc42 = Ras와 같은 단량체 GTPase 스위치 → actin 재배열"},
 {a:"c16-principles", b:"c18-cdk", w:"인산화 분자 스위치: Wee1(kinase)이 끄고 Cdc25(phosphatase)가 켠다"},
 {a:"c16-rtk", b:"c18-checkpoint", w:"Mitogen → RTK → Ras–MAPK → cyclin D 전사 → Rb 인산화"},
 {a:"c16-rtk", b:"c18-apoptosis", w:"PI3K–Akt가 Bad를 인산화해 Bcl2를 풀어 생존 유지"},
 {a:"c18-m", b:"c17-if", w:"M-Cdk가 lamin을 인산화 → nuclear lamina 해체 → 핵막 붕괴"},
 {a:"c18-m", b:"c17-mt", w:"방추사 = 동적 불안정성 + 선택적 안정화, colchicine·taxol 작용점"},
 {a:"c18-m", b:"c17-motor", w:"Kinesin·dynein이 interpolar MT를 밀고 당겨 방추사를 세운다"},
 {a:"c18-cytokinesis", b:"c17-muscle", w:"수축환 = actin + myosin II (근수축의 비근육 버전)"},
 {a:"c18-cytokinesis", b:"c17-actin", w:"Formin이 수축환의 곧은 actin 섬유를 만든다"},
 {a:"c18-m", b:"c19-meiosis", w:"Cohesin·kinetochore·separase를 감수분열이 재사용(cohesin 두 단계 제거). Colchicine 4배체 → 3배체 수박, 비분리 → 이수성"},
 {a:"c18-s", b:"c19-meiosis", w:"S기에 생긴 cohesin이 감수분열 I까지 상동을 붙든다 (chiasma와 함께)"},
 {a:"c18-overview", b:"c19-tools", w:"ts cdc 돌연변이 = 조건부 돌연변이로 필수 유전자 찾기"},
 {a:"c16-ip3", b:"c19-meiosis", w:"수정 시 Ca²⁺ 파동이 투명대를 굳혀 다정자 수정 차단"},
 {a:"c17-if", b:"c20-junctions", w:"Keratin이 desmosome·hemidesmosome에 고정 (pemphigus, EBS)"},
 {a:"c17-actin", b:"c20-junctions", w:"Adherens belt의 actin을 myosin이 조여 상피판을 접는다 (신경관)"},
 {a:"c17-actin", b:"c20-ecm", w:"Collagen → fibronectin → integrin → actin, focal adhesion이 세포 이동의 접착점"},
 {a:"c20-ecm", b:"c18-apoptosis", w:"부착 의존성: 기질에서 떨어진 세포는 apoptosis"},
 {a:"c19-linkage", b:"c20-ecm", w:"OI: 콜라겐 한 사슬의 Gly 치환이 삼량체 전체를 망침 = dominant negative"},
 {a:"c16-principles", b:"c20-junctions", w:"Gap junction은 접촉 의존 교신 통로, cAMP·이온 통과"},
 {a:"c16-camp", b:"c20-junctions", w:"cAMP는 gap junction으로 이웃 세포에 퍼진다"},
 {a:"c18-checkpoint", b:"c20-renewal", w:"G0·말단분화 세포 vs 계속 분열하는 줄기세포"},
 {a:"c18-apoptosis", b:"c20-renewal", w:"조직 유지 = 분열과 apoptosis·탈락의 균형"},
 {a:"c16-intra", b:"c20-pluripotent", w:"전사인자가 세포 정체성을 정한다 → 4인자로 iPS 재프로그래밍"},
 {a:"c16-rtk", b:"c20-cancergenes", w:"Ras GTPase 상실 = 꺼지지 않는 스위치 (인간 암의 30%), 우성 종양유전자"},
 {a:"c18-checkpoint", b:"c20-cancergenes", w:"p53 → p21 → Cdk OFF, Rb 경로: 암이 노리는 핵심 브레이크"},
 {a:"c20-renewal", b:"c20-colon", w:"Wnt가 계속 켜지면 crypt 세포가 멈추지 않는다 (APC 상실 → 대장암)"},
 {a:"c19-linkage", b:"c20-cancergenes", w:"GOF → 우성(종양유전자), LOF → 열성(종양억제유전자, two-hit)"},
 {a:"c18-m", b:"c20-cancer", w:"SAC·cohesin·separase 고장 → 이수성, 유전체 불안정성"},
 {a:"c19-meiosis", b:"c20-cancer", w:"비분리가 체세포에서 일어나면 암세포의 비정상 핵형"},
 {a:"c18-apoptosis", b:"c20-cancergenes", w:"Bcl2 과활성으로 apoptosis 차단 = 생존 경로 돌연변이"},
 {a:"c18-checkpoint", b:"c20-cancerprev", w:"HPV E6 → p53 분해, E7 → Rb 불활성화"},
 {a:"c20-cancergenes", b:"c20-colon", w:"APC·p53 two-hit, Ras 활성화가 대장암 단계마다 하나씩"},
 {a:"c20-cancer", b:"c20-cancerprev", w:"전이 여부가 생존을 가른다 (국한 92.7% vs 원격 27.8%)"},
 {a:"c20-pluripotent", b:"c20-cancergenes", w:"iPS 4인자의 Myc = 종양유전자 → 종양 위험"},
 {a:"c20-junctions", b:"c20-pluripotent", w:"오가노이드는 actin belt 접기처럼 스스로 상피를 접는다"},
 {a:"c17-mt", b:"c17-cilia", w:"Centriole(9 triplet)이 basal body가 되어 섬모를 키운다"},
 {a:"c19-meiosis", b:"c19-mendel", w:"상동 분리 = 분리의 법칙, 무작위 배향 = 독립의 법칙"},
 {a:"c20-junctions", b:"c20-cancer", w:"E-cadherin 상실 → 침윤·전이"}
];

/* 단원을 관통하는 큰 흐름 */
const PATHS = [
 {t:"성장인자에서 DNA 복제까지", d:"분열 결정은 밖에서 온 신호로 시작된다", steps:[["Mitogen","c16-rtk"],["RTK 이량체화·인산화","c16-rtk"],["Ras–GTP","c16-rtk"],["Raf→Mek→Erk","c16-rtk"],["Cyclin D 전사","c18-checkpoint"],["G1-Cdk → Rb 인산화","c18-checkpoint"],["E2F → S기 유전자","c18-checkpoint"],["Origin 발화","c18-s"]]},
 {t:"신경 자극에서 근수축까지", d:"Ca²⁺ 신호가 세포골격 모터를 켠다", steps:[["활동전위","c16-principles"],["T-tubule Ca²⁺ 통로","c17-muscle"],["SR Ca²⁺ 방출","c17-muscle"],["Ca²⁺–troponin","c16-ip3"],["Tropomyosin 이동","c17-muscle"],["Myosin II 주기","c17-muscle"],["Sarcomere 단축","c17-muscle"]]},
 {t:"복제된 염색체가 나뉘기까지", d:"같은 장치를 유사분열과 감수분열이 다르게 쓴다", steps:[["S기 cohesin","c18-s"],["M-Cdk: 응축·핵막 붕괴","c18-m"],["방추사(동적 불안정성)","c17-mt"],["Kinetochore 장력","c18-m"],["SAC 해제 → APC/C","c18-m"],["Securin 분해 → separase","c18-m"],["감수분열: cohesin 2단계","c19-meiosis"],["멘델 법칙","c19-mendel"]]},
 {t:"DNA 손상의 두 갈래", d:"멈추고 고치거나, 깔끔하게 죽는다", steps:[["DNA 손상","c18-checkpoint"],["p53 안정화","c18-checkpoint"],["p21 → Cdk OFF (수선)","c18-cdk"],["또는 Bax/Bak 활성","c18-apoptosis"],["Cytochrome c → caspase-9","c18-apoptosis"],["p53 돌연변이 → 암","c20-cancergenes"]]},
 {t:"기질에서 세포골격까지", d:"조직의 힘은 세포 밖 섬유와 안쪽 섬유가 이어져 전달된다", steps:[["Collagen","c20-ecm"],["Fibronectin","c20-ecm"],["Integrin","c20-ecm"],["Actin (focal adhesion)","c17-actin"],["부착 → 생존 신호","c18-apoptosis"],["Cadherin–keratin (desmosome)","c20-junctions"],["Keratin IF","c17-if"]]},
 {t:"줄기세포에서 암까지", d:"재생을 돕는 신호가 고장 나면 암이 된다", steps:[["Wnt 신호","c20-renewal"],["Crypt 줄기세포 분열","c20-renewal"],["전구세포 증폭","c20-renewal"],["분화·탈락","c20-renewal"],["APC 상실 → Wnt 계속 ON","c20-colon"],["Ras 활성 → 큰 용종","c20-cancergenes"],["p53 상실 → 침윤","c20-colon"],["E-cadherin 상실·기저막 통과","c20-cancer"],["전이","c20-cancer"]]}
];
