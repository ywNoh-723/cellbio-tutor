/* 퀴즈 문제 은행: [섹션 id, 질문, 선지 배열 또는 "OX", 정답 index, 해설]
   OX 문제: 0 = O(맞다), 1 = X(틀리다). 문제 id는 섹션 id + 섹션 내 순번 (새 문제는 섹션 끝에 추가). */
const QRAW = [
/* ---------- Ch16 ---------- */
["c16-principles","호르몬이 혈류를 타고 먼 곳의 표적 세포에 작용하는 신호 방식은?",["Paracrine","Endocrine","Contact-dependent","Synaptic"],1,"Endocrine은 혈류를 통해 전신으로 퍼진다. Paracrine은 국소 확산, synaptic은 시냅스 틈, contact-dependent는 막 결합 신호."],
["c16-principles","Acetylcholine이 심근에서는 박동을 늦추고 침샘에서는 분비를, 골격근에서는 수축을 일으킨다. 가장 적절한 설명은?",["신호분자의 구조가 조직마다 다르다","세포마다 수용체와 세포 내 신호 단백질 구성이 다르다","골격근에는 수용체가 없다","acetylcholine은 세포 내 수용체에 결합한다"],1,"같은 신호라도 수용체 종류와 그 뒤의 세포 내 신호 단백질·효과기가 달라 반응이 달라진다."],
["c16-principles","GTP 결합 단백질은 주로 phosphatase가 GTP를 제거하여 비활성화된다.","OX",1,"GTP 결합 단백질은 자기 GTPase 활성으로 GTP를 GDP로 가수분해해 꺼진다(GAP가 촉진). Phosphatase는 인산화 스위치를 끈다."],
["c16-principles","유전자 발현 변화를 필요로 하는 신호 반응은 기존 단백질의 인산화만으로 일어나는 반응보다 일반적으로 느리다.","OX",0,"단백질 변형은 초~분, 전사·번역이 필요한 반응은 분~시간."],
["c16-principles","결합한 막의 일부가 떨어져 나가 상대 세포에 붙거나 흡수되는 세포 간 교신 방식은?",["Tunneling nanotube","Gap junction","Trogocytosis","Exosome 분비"],2,"강의 표: trogocytosis = 막 패치의 이동. Nanotube는 세포 사이 관, gap junction은 connexon 통로."],
["c16-principles","세포 표면 수용체의 세 가지 주요 종류가 아닌 것은?",["Ion-channel-coupled receptor","G-protein-coupled receptor","Enzyme-coupled receptor","Nuclear receptor"],3,"Nuclear receptor는 세포 내 수용체(스테로이드 등)."],
["c16-principles","생존 신호를 포함한 모든 세포외 신호를 박탈당한 대부분의 동물세포는 어떻게 되는가?",["분화한다","무한 증식한다","Apoptosis로 죽는다","G2에 영구 정지한다"],2,"대부분의 세포는 생존을 위해 계속 신호가 필요하며, 없으면 apoptosis."],

["c16-gpcr","GPCR이 활성화되었을 때 G 단백질 α 소단위에서 일어나는 일은?",["GTP를 GDP로 가수분해한다","GDP를 방출하고 GTP를 결합한다","인산화된다","핵으로 이동한다"],1,"활성 GPCR이 GEF처럼 작용해 α의 GDP를 GTP로 교환 → α와 βγ 분리."],
["c16-gpcr","콜레라 독소가 설사를 일으키는 기전은?",["Gi-α를 GDP 상태로 고정","Gs-α를 ADP-ribosylation하여 GTP 가수분해를 막음 → cAMP 과다","Adenylyl cyclase를 직접 파괴","PDE를 활성화"],1,"Gs가 계속 켜져 장 상피의 cAMP가 높아지고 Cl⁻과 물이 장관으로 빠져나간다."],
["c16-gpcr","백일해(pertussis) 독소의 효과로 옳은 것은?",["Gs를 영구 활성화한다","Gi-α를 GDP 결합 상태로 고정해 억제 신호를 차단한다","Ras를 활성화한다","cGMP를 분해한다"],1,"Pertussis toxin은 Gi-α를 ADP-ribosylation하여 수용체와의 상호작용을 막고 꺼진 상태로 고정."],
["c16-gpcr","심장에서 acetylcholine이 박동을 늦추는 것은 Gi의 α 소단위가 adenylyl cyclase를 활성화하기 때문이다.","OX",1,"Gi의 βγ 복합체가 K⁺ 통로를 직접 열어 과분극 → 박동 감소."],
["c16-gpcr","활성화된 G 단백질에서 신호를 전달할 수 있는 것은?",["α 소단위만","βγ 복합체만","α(–GTP)와 βγ 모두","수용체만"],2,"분리된 α–GTP와 βγ 모두 표적 단백질과 상호작용할 수 있다."],
["c16-gpcr","Gq가 직접 활성화하는 효소는?",["Adenylyl cyclase","Phospholipase C-β","Guanylyl cyclase","PI 3-kinase"],1,"Gq → PLCβ → PIP₂ 절단 → IP₃ + DAG."],

["c16-camp","cAMP를 분해하여 신호를 끄는 효소는?",["Adenylyl cyclase","cAMP phosphodiesterase","Protein kinase A","Phospholipase C"],1,"PDE가 cAMP를 5′-AMP로 분해. Adenylyl cyclase는 합성."],
["c16-camp","cAMP의 주요 표적 단백질은?",["PKC","PKA","CaM-kinase","Akt"],1,"cAMP가 PKA의 조절 소단위에 결합 → 촉매 소단위 방출."],
["c16-camp","PKA가 핵으로 들어가 인산화하여 유전자 전사를 켜는 단백질은?",["NFAT","CREB","E2F","Rb"],1,"CREB(cAMP response element-binding protein) — cAMP 경로의 느린 반응."],
["c16-camp","골격근에서 adrenaline → cAMP → PKA 경로의 빠른 결과는?",["Glycogen 분해","CREB 의존 전사","DNA 복제","Collagen 분비"],0,"PKA가 glycogen 분해 효소들을 활성화해 근육 에너지 공급(슬라이드: For energy use in skeletal muscle)."],
["c16-camp","PDE 억제제를 처리하면 cAMP 신호는 짧아진다.","OX",1,"분해가 막혀 cAMP가 오래 유지 → 신호 연장."],

["c16-ip3","PLCβ가 PIP₂를 절단해 만드는 두 산물 중 ER의 Ca²⁺ 통로를 여는 것은?",["DAG","IP₃","PIP₃","cGMP"],1,"수용성 IP₃가 세포질로 확산해 ER의 IP₃-gated Ca²⁺ 통로를 연다. DAG는 막에 남는다."],
["c16-ip3","PKC가 활성화되는 데 필요한 것은?",["cAMP","DAG와 Ca²⁺","PIP₃만","cGMP"],1,"DAG(막) + Ca²⁺이 PKC를 막으로 불러 활성화."],
["c16-ip3","Calcineurin의 정체로 옳은 것은?",["Ca²⁺ 펌프","Ca²⁺/calmodulin 의존 Ser/Thr phosphatase","Ca²⁺ 의존 kinase","IP₃ 수용체"],1,"Calcineurin은 phosphatase로 NFAT를 탈인산화해 핵으로 보낸다(T세포 활성)."],
["c16-ip3","휴지 상태 세포질의 Ca²⁺ 농도는 세포 밖이나 ER 내부보다 훨씬 낮다.","OX",0,"세포질 ~10⁻⁷ M, 세포 밖·ER ~10⁻³ M. 작은 유입도 큰 상대 변화."],
["c16-ip3","Ca²⁺을 4개 결합하면 구조가 바뀌어 CaM-kinase 등을 활성화하는 단백질은?",["Troponin","Calmodulin","Tropomyosin","Calcineurin"],1,"Calmodulin은 보편적 세포 내 Ca²⁺ 수용체."],

["c16-no","혈관 평활근에서 NO의 직접적인 표적은?",["표면 GPCR","Guanylyl cyclase","Adenylyl cyclase","PKC"],1,"NO는 막을 통과해 세포 내 guanylyl cyclase를 활성화 → cGMP → 이완."],
["c16-no","Sildenafil(Viagra)의 작용 기전은?",["NO synthase 활성화","cGMP phosphodiesterase(PDE5) 억제로 cGMP 지속","Guanylyl cyclase 억제","Acetylcholine 분비 촉진"],1,"cGMP 분해를 막아 평활근 이완을 연장."],
["c16-no","Nitroglycerin이 협심증에 쓰이는 이유는?",["체내에서 NO로 바뀌어 혈관을 확장한다","cAMP를 분해한다","Ca²⁺ 통로를 연다","심박수를 높인다"],0,"Nitroglycerin → NO → guanylyl cyclase → cGMP → 혈관 확장."],
["c16-no","NO가 국소적으로만 작용하는 이유는?",["막을 통과하지 못해서","수 초 내에 분해·소실되어서","혈류로만 이동해서","핵수용체에 결합해서"],1,"NO는 반감기가 매우 짧아 생성 부위 근처에서만 작용."],
["c16-no","GPCR 연쇄반응에서 각 단계의 활성 효소가 다수의 하류 분자를 활성화하는 성질은 신호를 ___한다.",["증폭","차단","지연","역전"],0,"연쇄 증폭으로 적은 신호분자에도 큰 반응(예: 시각 rod 세포)."],

["c16-rtk","RTK 활성화의 올바른 순서는?",["인산화 → 신호 결합 → 이량체화","신호 결합 → 이량체화 → 교차 tyrosine 인산화 → 도킹","이량체화 → GTP 결합 → 인산화","신호 결합 → GDP/GTP 교환 → 이량체화"],1,"신호가 두 수용체를 묶고, 키나아제 도메인이 서로 인산화 → 인산 tyrosine이 도킹 자리."],
["c16-rtk","Ras를 활성화하는 단백질은?",["Ras-GAP","Ras-GEF","PKA","Calcineurin"],1,"GEF가 GDP를 내보내고 GTP 결합을 유도. GAP은 GTP 가수분해를 촉진해 끈다."],
["c16-rtk","MAPK 연쇄의 순서로 옳은 것은?",["Erk → Mek → Raf","Raf → Mek → Erk","Mek → Raf → Erk","Raf → Erk → Mek"],1,"Raf(MAPKKK) → Mek(MAPKK) → Erk(MAPK)."],
["c16-rtk","암에서 흔한 Ras 돌연변이의 결과는?",["GTP를 결합하지 못해 항상 OFF","GTP를 가수분해하지 못해 항상 ON","막에서 떨어짐","GEF가 될 수 없음"],1,"GTPase 활성을 잃은 Ras는 계속 켜져 증식 신호를 보낸다(기능획득, 우성)."],
["c16-rtk","PI3K가 만드는 막 지질 도킹 자리는?",["PIP₂","PIP₃","DAG","IP₃"],1,"PI3K가 PIP₂를 인산화해 PIP₃를 만들고, Akt 등이 PH 도메인으로 결합."],
["c16-rtk","Akt가 세포 생존을 촉진하는 기전은?",["Bcl2 유전자를 직접 전사","Bad를 인산화해 Bcl2를 놓아주게 함","Caspase-9을 활성화","Cytochrome c 방출 촉진"],1,"인산화된 Bad는 Bcl2에서 떨어지고, 자유로운 Bcl2가 apoptosis를 억제."],
["c16-rtk","PI3K–Akt 경로가 mTOR를 활성화하면 주로 촉진되는 것은?",["세포 성장(단백질 합성)","Apoptosis","근수축","세포질분열"],0,"mTOR(TOR)는 성장 신호 통합 키나아제 — 대사·생존·성장(슬라이드 T세포 예)."],

["c16-intra","세포 내 수용체에 결합하는 신호분자가 아닌 것은?",["Cortisol","Estradiol","Thyroid hormone","Adrenaline"],3,"Adrenaline은 친수성으로 표면 GPCR에 결합."],
["c16-intra","핵수용체(nuclear receptor)는 리간드 결합 후 주로 G 단백질을 활성화한다.","OX",1,"핵수용체는 리간드로 활성화되는 전사 조절 단백질 — DNA에 결합해 전사 조절."],
["c16-intra","식물 신호전달의 특징으로 옳은 것은?",["RTK가 주된 수용체이다","수용체 Ser/Thr kinase가 주류이고 RTK는 거의 없다","GPCR이 가장 많다","세포 내 수용체가 전혀 없다"],1,"식물은 동물과 다른 전략: receptor serine/threonine kinase, ethylene, phytochrome 등."],

/* ---------- Ch17 ---------- */
["c17-overview","세포골격 섬유 중 가장 굵은 것은?",["Actin filament","Intermediate filament","Microtubule","모두 같다"],2,"MT ~25 nm > IF ~10 nm > actin ~7 nm."],
["c17-overview","구조적 극성이 없고 모터 단백질도 없는 섬유는?",["Microtubule","Actin filament","Intermediate filament","Myosin filament"],2,"IF는 역평행 사량체로 조립되어 극성이 없다."],
["c17-overview","세포 이동(motility)에 직접 참여하지 않는 섬유는?",["Actin","Microtubule","Intermediate filament","모두 참여한다"],2,"IF는 기계적 지지 전담. 슬라이드: IF do not participate in cell motility."],
["c17-overview","Microtubule 단위체에 결합하는 뉴클레오타이드와 actin 단위체에 결합하는 뉴클레오타이드의 짝은?",["ATP / GTP","GTP / ATP","GTP / GTP","ATP / ATP"],1,"Tubulin은 GTP, actin은 ATP."],

["c17-if","IF가 극성을 잃게 되는 조립 단계는?",["단량체 → 이량체","이량체 → 역평행 엇갈린 사량체","사량체 8개 측면 결합","밧줄 꼬임"],1,"두 이량체가 반대 방향으로 엇갈려 붙어 양 끝이 같아진다."],
["c17-if","IF 종류마다 central rod domain은 비슷하고 terminal domain은 달라 특정 세포질 성분과 상호작용한다.","OX",0,"Rod는 포장용으로 보존, 노출된 말단 도메인이 특이성."],
["c17-if","Progeria(조로증)의 원인은?",["Keratin 돌연변이","Lamin A 돌연변이","Plectin 결손","Tubulin 돌연변이"],1,"결함 있는 nuclear lamina → 핵막 구조 이상 → 조기 노화."],
["c17-if","Pemphigus의 원인으로 옳은 것은?",["Keratin 유전자 돌연변이","Desmosomal cadherin에 대한 자가항체","Integrin 결손","Vitamin C 결핍"],1,"자가항체가 desmosome을 깨뜨려 심한 물집, 체액 누출."],
["c17-if","Epidermolysis bullosa simplex(EBS)의 원인은?",["Keratin(또는 plectin) 유전자 돌연변이","Lamin 돌연변이","Collagen Gly 치환","Cadherin 자가항체"],0,"Keratin 그물이 약해 가벼운 마찰에도 기저세포가 터져 물집."],
["c17-if","Nuclear lamina의 해체를 일으키는 것은?",["Lamin의 탈인산화","Lamin의 인산화","GTP 가수분해","Ca²⁺ 결합"],1,"M기에 M-Cdk가 lamin을 인산화 → 해체 → 핵막 붕괴."],
["c17-if","IF를 미세소관·actin과 연결하는 linker 단백질은?",["Plectin","Kinesin","Cofilin","Troponin"],0,"Plectin은 IF를 다발로 묶고 다른 세포골격과 잇는다."],
["c17-if","핵막을 가로질러 세포질 골격과 nuclear lamina를 연결하는 단백질 군은?",["SUN–KASH","Claudin–occludin","Cadherin–catenin","ORC–Cdc6"],0,"SUN(내막)과 KASH(외막)가 핵막을 연결."],

["c17-mt","Microtubule의 (+)끝에 노출된 소단위는?",["α-tubulin","β-tubulin","γ-tubulin","Actin"],1,"모든 이량체가 같은 방향 → (+)끝은 β-tubulin, (−)끝은 α-tubulin."],
["c17-mt","중심체에서 미세소관 핵형성을 담당하는 것은?",["Centriole 자체","γ-tubulin ring complex","Kinesin","Plectin"],1,"중심체 기질의 γ-tubulin ring에서 MT가 자라며 (−)끝이 묻힌다."],
["c17-mt","동적 불안정성에서 MT가 급격히 줄어드는 직접적 원인은?",["GTP cap의 소실로 GDP-tubulin이 노출됨","ATP 고갈","Kinesin 결합","(−)끝 캡 형성"],0,"GDP-tubulin은 서로 약하게 결합해 원섬유가 벗겨진다."],
["c17-mt","Taxol과 colchicine에 대한 설명으로 옳은 것은?",["둘 다 MT를 안정화한다","Taxol은 안정화, colchicine은 중합을 막는다","Taxol은 중합 억제, colchicine은 안정화","둘 다 actin에 작용한다"],1,"기전은 반대지만 둘 다 방추사 기능을 망쳐 분열을 멈춘다."],
["c17-mt","미세소관 (+)끝이 세포 피질의 capping 단백질에 붙어 안정화되면 세포가 극성화될 수 있다.","OX",0,"선택적 안정화 → 배열이 한쪽으로 치우침(낚싯줄 비유)."],
["c17-mt","Centriole은 동물세포 방추사 형성에 절대적으로 필요하다.","OX",1,"레이저로 centriole을 제거해도 방추사 형성 가능, centriole 없는 초파리도 발생은 정상."],
["c17-mt","Microtubule 원섬유(protofilament)의 수는?",["9","11","13","20"],2,"단면에 13개 원섬유."],

["c17-motor","축삭 말단에서 세포체로 낡은 미토콘드리아를 되돌려 보내는 모터는?",["Kinesin","Cytoplasmic dynein","Myosin II","Myosin I"],1,"축삭 MT의 (+)끝은 말단 쪽 → 세포체 방향 = (−)끝 = dynein."],
["c17-motor","ER을 세포 바깥쪽으로 펼치는 모터와 Golgi를 중심체 근처로 모으는 모터의 짝은?",["Dynein / kinesin","Kinesin / dynein","Myosin / kinesin","Kinesin / myosin"],1,"Kinesin(+)이 ER을 바깥쪽으로, dynein(−)이 Golgi를 안쪽으로."],
["c17-motor","Kinesin의 머리는 ATP를 결합·가수분해하며 미세소관 위를 한 머리가 다른 머리를 넘어서는 방식으로 걷는다.","OX",0,"Hand-over-hand, 8 nm 걸음."],
["c17-motor","모터 단백질의 꼬리(tail)의 역할은?",["ATP 가수분해","섬유 결합","화물(직접 또는 adaptor) 결합","GTP 결합"],2,"머리 = ATP·섬유, 꼬리 = 화물."],

["c17-cilia","섬모·편모 축사의 미세소관 배열은?",["9 triplet + 0","9 doublet + 2 single","13 + 2","9 doublet + 0"],1,"9+2 배열."],
["c17-cilia","Basal body(centriole)의 배열은?",["9+2 doublet","9 triplet, 중앙 없음","13 protofilament","9 single + 2"],1,"Centriole/basal body = 9 triplet."],
["c17-cilia","편모에서 연결 단백질(nexin 등)을 제거하고 ATP를 주면?",["굽힘이 강해진다","Doublet들이 망원경처럼 미끄러진다","운동이 완전히 멈춘다","9+2가 9+0이 된다"],1,"연결이 미끄러짐을 굽힘으로 바꾸므로, 없으면 미끄러지기만 한다."],
["c17-cilia","섬모의 power stroke는 recovery stroke보다 느리다.","OX",1,"빠른 power stroke로 액체를 밀고, 느린 recovery stroke로 돌아온다."],

["c17-actin","Treadmilling에 대한 설명으로 옳은 것은?",["(−)끝에서 첨가, (+)끝에서 손실","(+)끝 첨가 속도 = (−)끝 손실 속도 → 길이 일정","GTP cap 소실로 수축","Myosin이 섬유를 미끄러뜨림"],1,"단량체는 + → − 로 이동하지만 섬유 길이는 일정."],
["c17-actin","Lamellipodium의 가지 친 actin 그물을 만드는 핵형성 단백질은?",["Formin","ARP 복합체","Thymosin","Cofilin"],1,"ARP 복합체는 기존 섬유 옆에 결합해 가지를 낸다. Formin은 곧은 섬유."],
["c17-actin","섬유아세포에 활성형 Rac을 주입하면 나타나는 구조는?",["Stress fiber","세포 둘레 전체의 거대 lamellipodium","다수의 filopodia","수축환"],1,"Rho → stress fiber, Rac → lamellipodium, Cdc42 → filopodia."],
["c17-actin","활성형 Cdc42를 주입하면?",["Stress fiber 형성","Filopodia 다수 돌출","Lamellipodium 형성","Actin 해체"],1,"Cdc42 → filopodia."],
["c17-actin","세포 기어가기(crawling) 순서로 옳은 것은?",["견인 → 부착 → 돌출","돌출 → 부착 → 견인","부착 → 견인 → 돌출","돌출 → 견인 → 부착"],1,"앞에서 actin 중합으로 밀고(돌출), 기질에 붙고(부착), 뒤쪽 myosin 수축으로 끌어온다(견인)."],
["c17-actin","F-actin에 결합해 안정화시키며 형광 염색에 쓰이는 물질은?",["Cytochalasin","Phalloidin","Colchicine","Latrunculin"],1,"Phalloidin(버섯 독소)은 F-actin 특이 결합."],
["c17-actin","Myosin I에 대한 설명으로 틀린 것은?",["머리가 하나다","Actin의 (+)끝 방향으로 걷는다","양극성 섬유를 만들어 근수축을 일으킨다","소포를 actin을 따라 이동시킨다"],2,"양극성 섬유와 근수축은 myosin II."],
["c17-actin","Actin 단량체를 격리해 중합을 막는 단백질은?",["Profilin","Thymosin","Formin","Fimbrin"],1,"Thymosin은 격리, profilin은 (+)끝 첨가 촉진."],

["c17-muscle","Sarcomere 수축 시 길이가 변하지 않는 것은?",["I band","H zone","A band","Z–Z 거리"],2,"A band = myosin 섬유 길이 → 일정. I band와 H zone은 짧아진다."],
["c17-muscle","Myosin 머리를 actin에서 떨어지게 하는 사건은?",["ATP 가수분해","ATP 결합","Pi 방출","ADP 방출"],1,"ATP 결합 → 분리. 그래서 ATP가 없으면 rigor mortis."],
["c17-muscle","Myosin II의 power stroke를 직접 촉발하는 사건은?",["ATP 결합","Pi 방출","Ca²⁺ 결합","ADP 결합"],1,"약하게 재결합한 뒤 Pi 방출 → power stroke, 이후 ADP 방출."],
["c17-muscle","Z disc에 고정되는 것은?",["Myosin의 꼬리","Actin 섬유의 (+)끝","Actin 섬유의 (−)끝","Tropomyosin"],1,"Z disc는 actin (+)끝의 부착점."],
["c17-muscle","골격근에서 T-tubule의 전압 개폐 Ca²⁺ 통로는 SR의 Ca²⁺ 방출 통로와 물리적으로 연결되어 있다.","OX",0,"슬라이드 Fig 17-45: physical linkage."],
["c17-muscle","Ca²⁺이 근수축을 개시하는 직접 기전은?",["Myosin을 인산화","Troponin에 결합 → tropomyosin이 myosin 결합 자리에서 비켜남","Actin 중합","ATP 합성"],1,"Ca²⁺–troponin → tropomyosin 이동 → myosin 결합 자리 노출."],
["c17-muscle","사후경직(rigor mortis)의 원인은?",["Ca²⁺ 부족","ATP 고갈로 myosin 머리가 actin에서 떨어지지 못함","Troponin 분해","Actin 해체"],1,"ATP 결합이 있어야 분리된다."],
["c17-muscle","Myosin II 섬유 가운데의 bare zone은 무엇으로 이루어지는가?",["머리만","꼬리만","Actin","Titin"],1,"양극성 섬유의 가운데는 꼬리만 있다."],

/* ---------- Ch18 ---------- */
["c18-overview","MPF(maturation-promoting factor)의 정체는?",["G1-Cdk","M-Cdk (M cyclin + Cdk)","APC/C","p53"],1,"개구리 난자에서 발견된 M기 유도 인자 = M-Cdk."],
["c18-overview","초기 개구리 배아의 세포주기가 매우 빠른 이유는?",["S기가 없어서","G1과 G2가 거의 없어서","M기가 없어서","Cdk가 없어서"],1,"성장 없이 분열만 반복하므로 G1·G2를 건너뛴다."],
["c18-overview","효모 ts cdc 돌연변이체를 제한 온도에 두면 세포들이 무작위 단계에 흩어져 멈춘다.","OX",1,"모든 세포가 같은 단계(그 유전자가 작용하는 단계)에서 멈춘다."],

["c18-cdk","세포주기 동안 농도가 일정하게 유지되는 것은?",["Cyclin B","Cyclin E","Cdk","Securin"],2,"Cdk 양은 일정, cyclin이 오르내린다."],
["c18-cdk","G1/S-Cdk의 구성은?",["Cyclin D + Cdk4/6","Cyclin E + Cdk2","Cyclin A + Cdk2","Cyclin B + Cdk1"],1,"G1/S-Cdk = cyclin E–Cdk2."],
["c18-cdk","외부 mitogen에 의해 수준이 결정되는 cyclin은?",["Cyclin A","Cyclin B","Cyclin D","Cyclin E"],2,"Cyclin D는 주기 자체가 아니라 mitogen이 정한다."],
["c18-cdk","M-Cdk의 억제 인산을 제거해 활성화하는 효소는?",["Wee1","Cdc25","APC/C","Separase"],1,"Cdc25 = phosphatase(ON), Wee1 = kinase(OFF)."],
["c18-cdk","M cyclin이 서서히 쌓여도 M-Cdk 활성이 한꺼번에 켜지는 이유는?",["Cyclin이 갑자기 합성되어서","활성 M-Cdk가 Cdc25를 켜는 양성 되먹임","APC/C가 활성화되어서","p21이 분해되어서"],1,"양성 되먹임 → 스위치처럼 all-or-none."],
["c18-cdk","APC/C가 cyclin을 제거하는 방식은?",["인산화","Ubiquitin 부착 → proteasome 분해","탈인산화","핵 밖으로 수송"],1,"APC/C는 ubiquitin ligase."],
["c18-cdk","Cdk 억제 단백질(CKI)의 예는?",["p27, p21","Cdc25, Wee1","Securin, separase","Rb, E2F"],0,"p27·p21은 cyclin–Cdk에 결합해 억제."],
["c18-cdk","Cdc25가 기능을 잃은 세포는 어느 시점에서 멈추겠는가?",["G1","S","G2 (M기 진입 불가)","Anaphase"],2,"M-Cdk의 억제 인산이 제거되지 않아 M기에 들어가지 못한다."],
["c18-cdk","Cdk 활성을 조절하는 네 가지 방법이 아닌 것은?",["Cyclin 합성","Cyclin 분해","Cdk 인산화/탈인산화","Cdk 유전자 증폭"],3,"네 가지: 만들기, 부수기, 인산화, 억제자 결합."],

["c18-checkpoint","Metaphase → anaphase 체크포인트의 브레이크는?",["CKI","Cdc25 억제","APC/C 억제","Rb"],2,"부착 안 된 kinetochore가 APC/C를 억제."],
["c18-checkpoint","G2/M 체크포인트에서 DNA 손상 시 브레이크로 작용하는 것은?",["APC/C 억제","Cdc25 억제 → M-Cdk 억제 인산 유지","Cyclin D 분해","Separase 억제"],1,"Lecture 2: 신호가 Cdc25를 막아 M-Cdk가 꺼진 채 유지."],
["c18-checkpoint","Rb 단백질이 S기 진입을 막는 상태는?",["인산화된 상태","저인산화(탈인산) 상태","분해된 상태","핵 밖에 있는 상태"],1,"저인산화 Rb가 E2F를 붙잡는다. Cdk가 인산화하면 브레이크가 풀린다."],
["c18-checkpoint","Rb가 소실된 세포의 특징은?",["S기에 들어가지 못한다","Mitogen 없이도 S기에 들어간다","G0에 영구 정지","Apoptosis만 한다"],1,"브레이크가 없어 mitogen 비의존적 증식 — 망막모세포종."],
["c18-checkpoint","DNA 손상 시 p53이 세포주기를 멈추는 경로는?",["p53 → Cdc25 활성","p53 → p21 전사 → G1/S-Cdk·S-Cdk 억제","p53 → cyclin D 합성","p53 → APC/C 억제"],1,"p21은 CKI."],
["c18-checkpoint","G0에서 다시 주기로 돌아올 수 있는 세포의 예는?",["신경세포","골격근 세포","간세포","적혈구"],2,"간세포는 손상 시 재진입. 신경·근육은 말단분화."],
["c18-checkpoint","p53 돌연변이는 인간 암의 약 절반에서 발견된다.","OX",0,"손상된 세포가 계속 분열하게 된다."],

["c18-s","Origin licensing(preRC 형성)이 일어나는 시기는?",["G1, Cdk 낮을 때","S, Cdk 높을 때","G2","M"],0,"ORC + Cdc6 → helicase 장착."],
["c18-s","S-Cdk가 재복제를 막는 핵심 기전은?",["ORC를 분해","Cdc6를 분해해 새 preRC 형성을 막음","Helicase를 억제","Cohesin을 절단"],1,"발화와 동시에 재허가를 차단 → once and only once."],
["c18-s","Cdk 활성이 계속 낮게 유지되는 세포에서 origin은?",["허가되지만 발화하지 못한다","발화하지만 허가되지 않는다","여러 번 복제된다","정상 복제된다"],0,"낮은 Cdk = 허가만, 높은 Cdk = 발화만."],
["c18-s","자매 염색분체를 서로 묶는 고리 단백질은?",["Condensin","Cohesin","Separase","Securin"],1,"Cohesin = 사이를 묶음, condensin = 각 염색분체 압축."],
["c18-s","Condensin은 S기부터 자매 염색분체 사이를 연결해 anaphase까지 유지한다.","OX",1,"그건 cohesin. Condensin은 M-Cdk에 의해 활성화되어 각 염색분체를 응축."],

["c18-m","M-Cdk가 nuclear lamin을 인산화하면?",["염색체 응축","핵막 붕괴","방추사 조립","세포질분열"],1,"Lamin 인산화 → lamina 해체 → 핵막 붕괴(Ch17 IF와 연결)."],
["c18-m","방추사 가운데서 반대 극의 것끼리 겹쳐 모터 단백질로 안정화되는 미세소관은?",["Kinetochore MT","Interpolar MT","Astral MT","Basal body MT"],1,"Astral은 피질로, kinetochore MT는 염색체로."],
["c18-m","Kinetochore 부착이 올바르다는 신호는?",["GTP cap","장력(tension)","Ca²⁺ 파동","Cyclin 분해"],1,"양쪽 극에서 당길 때만 장력 → 부착 안정화."],
["c18-m","부착되지 않은 kinetochore 하나가 anaphase를 막는 기전은?",["Separase를 직접 분해","'기다려' 신호로 APC/C를 억제","Cohesin을 추가 합성","M-Cdk를 끔"],1,"Spindle assembly checkpoint."],
["c18-m","Colchicine을 처리한 분열 중인 세포는?",["Anaphase로 빠르게 진행","방추사가 형성되지 않아 M기(metaphase)에 정지","G1에 정지","S기를 반복"],1,"Tubulin 중합 차단 → kinetochore 부착 불가 → SAC → M기 정지."],
["c18-m","Anaphase 개시의 올바른 순서는?",["Separase → securin 분해 → APC/C","APC/C 활성 → securin 분해 → separase 활성 → cohesin 절단","Cohesin 절단 → APC/C → securin","M cyclin 분해 → securin 분해"],1,"APC/C는 cohesin을 직접 자르지 않는다."],
["c18-m","APC/C가 M cyclin을 분해하면 일어나는 일은?",["Anaphase 시작","M-Cdk OFF → 핵막 재형성·세포질분열(유사분열 종료)","DNA 복제","중심체 복제"],1,"같은 효소의 두 번째 스위치."],
["c18-m","중심체 복제를 유발하는 것은?",["M-Cdk","G1/S-Cdk와 S-Cdk","APC/C","Separase"],1,"한 주기에 한 번, G1→S 시점에 복제."],
["c18-m","핵막이 붕괴하고 미세소관이 kinetochore를 포획하는 단계는?",["Prophase","Prometaphase","Metaphase","Telophase"],1,"Prometaphase에서 탐색·포획."],
["c18-m","SAC가 실패하면 염색체 잘못 분리 → 이수성(aneuploidy)이 생기며, 이는 암세포에서 흔하다.","OX",0,"Tan et al. 2015 영상: 방추사 조립 오류."],
["c18-m","Kinetochore MT가 짧아져 염색체가 극으로 끌려가는 단계는?",["Anaphase A","Anaphase B","Telophase","Prometaphase"],0,"Anaphase B는 극 사이가 멀어지는 단계(교과서)."],

["c18-cytokinesis","동물세포 수축환을 구성하는 것은?",["Microtubule + kinesin","Actin + myosin II","Keratin + plectin","Tubulin + dynein"],1,"근수축과 같은 actin–myosin II 원리."],
["c18-cytokinesis","분열구(cleavage furrow)의 방향은?",["방추사 축과 평행","방추사 축에 수직","무작위","핵막에 평행"],1,"방추사가 위치를 정하고, 분열면은 축에 수직."],
["c18-cytokinesis","식물세포는 수축환 대신 phragmoplast로 세포판을 만들어 분열한다.","OX",0,"세포벽 때문에 안쪽부터 새 벽을 만든다(교과서)."],

["c18-apoptosis","Apoptosis의 특징이 아닌 것은?",["막이 온전하다","세포가 응축·조각화된다","대식세포가 포식한다","염증 반응을 일으킨다"],3,"염증은 necrosis의 특징."],
["c18-apoptosis","내인성 경로에서 미토콘드리아로부터 방출되어 apoptosome 형성을 유도하는 것은?",["Bcl2","Cytochrome c","Fas","Caspase-8"],1,"Cytochrome c + Apaf1 → apoptosome → caspase-9."],
["c18-apoptosis","외인성 경로에서 활성화되는 개시 caspase는?",["Caspase-3","Caspase-8","Caspase-9","Caspase-1"],1,"Fas ligand → Fas → DISC → caspase-8."],
["c18-apoptosis","Bax/Bak의 활성을 억제하는 단백질은?",["Bcl2","Cytochrome c","Apaf1","p53"],0,"Bcl2는 항-apoptosis."],
["c18-apoptosis","Caspase 연쇄반응에 대한 설명으로 틀린 것은?",["Procaspase로 저장된다","개시 caspase가 실행 caspase를 활성화한다","증폭적이고 비가역적이다","실행 caspase는 쉽게 다시 procaspase로 돌아간다"],3,"절단으로 활성화되므로 되돌릴 수 없다."],
["c18-apoptosis","발생 중 과잉 생산된 뉴런의 수가 표적 조직 크기에 맞춰지는 기전은?",["뉴런끼리의 융합","표적이 내는 생존인자 경쟁 → 못 받은 뉴런 apoptosis","Necrosis","세포주기 정지"],1,"생존인자가 제한되어 있어 자동 조절."],
["c18-apoptosis","실행 caspase가 절단해 핵을 해체시키는 대표 표적은?",["Tubulin","Nuclear lamin","Collagen","Cyclin"],1,"슬라이드: executioner caspases cut lamins."],

/* ---------- Ch19 ---------- */
["c19-sexrep","감수분열을 하는 세포는?",["모든 체세포","생식계열(germ line) 세포만","신경세포","줄기세포 전부"],1,"체세포는 유사분열만."],
["c19-sexrep","유성생식의 주된 이점은?",["빠른 번식","부모 하나로 충분","매 세대 새로운 대립유전자 조합 → 변하는 환경에 유리","동일한 자손"],2,"무성생식은 빠르지만 다양성이 없다."],

["c19-meiosis","감수분열의 결과로 옳은 것은?",["1번 복제, 1번 분열, 이배체 2개","1번 복제, 2번 분열, 반수체 4개","2번 복제, 2번 분열, 반수체 4개","복제 없이 2번 분열"],1,"한 번 복제, 두 번 분열."],
["c19-meiosis","하나의 bivalent에 포함된 염색분체 수는?",["1","2","4","8"],2,"상동 2개 × 자매 2개 = 4."],
["c19-meiosis","교차(crossing-over)의 분자적 기전은?",["염색체 융합","이중가닥 절단 후 상동을 주형으로 수선","DNA 복제 오류","전위인자 이동"],1,"DNA 수선 경로를 의도적으로 사용."],
["c19-meiosis","Chiasma의 역할 두 가지로 옳은 것은?",["다양성 생성, anaphase I까지 상동 연결","핵막 붕괴, 방추사 형성","DNA 복제, 응축","Cohesin 절단, 세포질분열"],0,"교차 지점이 상동을 물리적으로 묶어 둔다."],
["c19-meiosis","감수분열 I metaphase에서 자매 kinetochore의 배향은?",["반대 극 (bi-orientation)","같은 극 (mono-orientation)","무작위","부착하지 않음"],1,"그래서 상동이 분리된다."],
["c19-meiosis","Anaphase I에 절단되는 cohesin은?",["동원체 cohesin","팔(arm) cohesin","모든 cohesin","절단되지 않는다"],1,"동원체 cohesin은 보존되었다가 anaphase II에 절단."],
["c19-meiosis","Synaptonemal complex의 기능은?",["자매 염색분체를 묶는다","교차가 끝날 때까지 상동을 지퍼처럼 붙든다","방추사를 핵형성한다","Cohesin을 절단한다"],1,"교차 완료 후 떨어져 나간다."],
["c19-meiosis","반수체 염색체 수가 3인 생물(2n=6)이 독립 분리만으로 만들 수 있는 배우자 조합 수는?",["3","6","8","9"],2,"2ⁿ = 2³ = 8. 사람은 2²³ ≈ 840만."],
["c19-meiosis","다운증후군의 원인은?",["21번 염색체 결실","21번 염색체 삼염색체(비분리)","교차 실패","배수성 4n"],1,"비분리 → 이수성 배우자. 주로 난모세포."],
["c19-meiosis","씨없는 수박이 불임인 이유는?",["2배체라서","3배체라 상동 3개가 2:1로 무작위 분리 → 거의 모든 배우자가 이수성","4배체라서","교차가 없어서"],1,"정상 배우자 확률 ≈ 1/1,024."],
["c19-meiosis","3배체 씨없는 수박을 만드는 교배는?",["2n♀ × 2n♂","4n♀ × 2n♂","2n♀ × 4n♂","4n♀ × 4n♂"],1,"Colchicine으로 만든 4배체를 모계로. 반대 교배는 씨가 거의 안 생기고, 4n×4n은 씨 있는 4배체."],
["c19-meiosis","수정 후 다정자 수정(polyspermy)을 막는 신호는?",["cAMP 증가","Ca²⁺ 파동 → 투명대 경화","Wnt 신호","p53 활성"],1,"정자 둘이 들어가면 3배체 → 정상 발생 불가."],
["c19-meiosis","감수분열 II는 DNA 복제 없는 유사분열과 비슷하다.","OX",0,"자매 염색분체가 분리된다."],

["c19-mendel","Yy × Yy 교배에서 F2의 유전자형 비는?",["3:1","1:2:1","9:3:3:1","1:1"],1,"표현형 비는 3:1."],
["c19-mendel","YyRr × YyRr에서 녹색(yy)이면서 둥근(R_) 자손의 비율은?",["1/16","3/16","9/16","1/4"],1,"1/4 × 3/4 = 3/16."],
["c19-mendel","YyRr × YyRr에서 yyrr의 비율은?",["1/4","1/8","1/16","3/16"],2,"1/4 × 1/4."],
["c19-mendel","분리의 법칙에 해당하는 염색체 행동은?",["교차","Anaphase I에 상동염색체가 분리","Anaphase II에 자매 분리","S기 복제"],1,"Y와 y를 가진 상동이 갈라져 배우자마다 하나씩."],
["c19-mendel","독립의 법칙에 해당하는 염색체 행동은?",["각 상동쌍이 metaphase I에서 무작위로 배향","교차","Cohesin 2단계 제거","비분리"],0,"YR/yr과 Yr/yR이 같은 확률."],
["c19-mendel","멘델 실험에서 혼합설을 반박한 관찰은?",["F1이 중간 형질","F1에서 사라진 녹색이 F2에서 그대로 다시 나타남","모든 자손이 같음","형질이 연속적으로 변함"],1,"대립유전자는 섞이지 않고 입자처럼 전달."],
["c19-mendel","알비노증 가계도에서 세대를 건너뛰어 나타나는 것은 열성 형질의 특징이다.","OX",0,"보인자 부모 사이에서 나타남. 사촌혼은 확률을 높인다."],
["c19-mendel","우성 표현형 개체(Y_)를 yy와 교배했더니 황색:녹색 = 1:1이었다. 이 개체의 유전자형은?",["YY","Yy","yy","알 수 없음"],1,"검정교배: Yy × yy → 1:1. YY였다면 모두 황색."],

["c19-linkage","두 유전자 사이 재조합 빈도가 매우 낮다면?",["서로 다른 염색체에 있다","같은 염색체의 가까운 위치에 있다","같은 염색체의 먼 위치에 있다","교차가 없는 생물이다"],1,"재조합 빈도 ∝ 거리."],
["c19-linkage","기능상실 돌연변이가 우성으로 나타나는 대표 예외는?",["Gain of function","Dominant negative","Haplotype","Complementation"],1,"돌연변이 산물이 정상 산물까지 방해(예: 콜라겐 OI)."],
["c19-linkage","기능획득(gain-of-function) 돌연변이는 대개 열성이다.","OX",1,"활성↑ 또는 잘못된 시간·장소 → 정상 사본이 있어도 드러나므로 대개 우성."],
["c19-linkage","같은 염색체에서 멀리 떨어진 두 유전자는 독립적으로 분리되는 것처럼 행동할 수 있다.","OX",0,"교차가 자주 일어나 연관이 깨진다."],

["c19-tools","정유전학(forward genetics)의 흐름은?",["유전자 → 표현형","표현형 → 유전자 (무작위 돌연변이 + 스크린)","CRISPR → 표현형","RNAi → 단백질"],1,"역유전학은 유전자 → 표현형(knockout, RNAi, CRISPR)."],
["c19-tools","온도민감성(ts) 돌연변이가 특히 유용한 이유는?",["돌연변이율이 높아서","없애면 죽는 필수 유전자도 제한 온도에서만 기능을 끊어 연구할 수 있어서","항상 우성이라서","재조합이 쉬워서"],1,"허용 온도에서 키우고 제한 온도에서 표현형 관찰."],
["c19-tools","같은 표현형의 두 열성 돌연변이를 교배했더니 자손이 모두 정상이었다. 결론은?",["같은 유전자의 돌연변이","서로 다른 유전자의 돌연변이(상보)","우성 돌연변이","연관된 유전자"],1,"각자 정상 사본을 제공해 서로 보완."],
["c19-tools","두 알비노 계통을 교배해 색소 있는 자손이 나왔다면 두 계통은 같은 유전자에 결함이 있다.","OX",1,"상보성 → 다른 유전자."],

["c19-human","GWAS에서 질환과 연관된 SNP가 의미하는 것은?",["그 SNP가 반드시 원인 돌연변이다","원인 돌연변이가 그 SNP 근처(같은 haplotype)에 있다","질환이 환경 탓이다","그 SNP는 무작위다"],1,"함께 유전되는 표지."],
["c19-human","노인성 황반변성(AMD) GWAS로 찾은 유전자는?",["ABCC11","CFH","CCR5","BRCA1"],1,"~100,000 SNP, 146명으로 CFH 발견."],
["c19-human","귀지 유형(마른/젖은)과 체취를 결정하는 SNP가 있는 유전자는?",["CFH","ABCC11","COL1A1","Lgr5"],1,"한국인은 거의 모두 마른 귀지."],
["c19-human","자폐처럼 드문 de novo 변이가 큰 효과를 내는 경우 주로 쓰는 방법은?",["GWAS","Exome/genome sequencing","연관 분석만","Complementation"],1,"흔한 SNP는 효과가 작고, 드문 변이는 시퀀싱으로."],
["c19-human","이웃한 SNP들이 함께 유전되는 구간을 무엇이라 하는가?",["Bivalent","Haplotype block","Chiasma","Synaptonemal complex"],1,"교차가 드문 구간."],
["c19-human","단일유전자 질환은 흔하고 다유전자 질환은 드물다.","OX",1,"반대: monogenic은 드물고 심함, polygenic은 흔함."],

/* ---------- Ch20 ---------- */
["c20-tissues","결합조직에서 기계적 하중을 주로 지는 것은?",["세포 접합","세포외기질","세포골격만","기저막"],1,"상피는 접합이, 결합조직은 기질이 하중."],
["c20-tissues","동물의 4가지 기본 조직이 아닌 것은?",["상피","결합조직","근육","혈관"],3,"상피·결합·근육·신경."],

["c20-ecm","콜라겐 삼중나선에 3번째마다 반복되는 아미노산은?",["Pro","Gly","Lys","Cys"],1,"Gly-X-Y. 작은 Gly만 나선 안쪽에 들어간다."],
["c20-ecm","Procollagen의 propeptide가 분비 후 세포 밖에서 잘리는 이유는?",["분비를 돕기 위해","세포 안에서 fibril이 형성되면 세포가 망가지므로","분해를 막기 위해","Integrin과 결합하기 위해"],1,"절단 후에야 fibril 자가조립."],
["c20-ecm","괴혈병의 원인은?",["Gly 치환","Vitamin C 결핍 → prolyl hydroxylase 기능 저하","N-proteinase 결손","Type V 콜라겐 결손"],1,"Pro 수산화가 안 돼 나선이 약함 → 잇몸 출혈, 상처 회복 지연."],
["c20-ecm","골형성부전증(OI)이 우성으로 유전되는 이유는?",["기능획득","한 사슬의 Gly 치환이 삼중나선 전체를 망침 (dominant negative)","X-연관","미토콘드리아 유전"],1,"Ch19 연결: 삼량체 단백질의 dominant negative."],
["c20-ecm","늘어나는 피부와 헐거운 관절이 특징인 콜라겐 처리 질환은?",["OI","Scurvy","Ehlers–Danlos syndrome","Pemphigus"],2,"Propeptide 절단, Lys 수산화, fibril 조립(type V/III) 결함."],
["c20-ecm","ECM에서 세포골격까지의 연결 순서는?",["Integrin → collagen → fibronectin → actin","Collagen → fibronectin → integrin → actin","Fibronectin → actin → integrin → collagen","Collagen → integrin → keratin → fibronectin"],1,"Fibronectin이 collagen과 integrin을 잇는다."],
["c20-ecm","백혈구가 혈관 밖으로 나가기 위해 integrin을 켜는 것은 어떤 신호 방향인가?",["Outside-in","Inside-out","Paracrine","Endocrine"],1,"세포 안 신호 → integrin 활성 → 기질 붙잡기."],
["c20-ecm","기질에 붙지 못한 정상 상피세포의 운명은?",["무한 증식","Apoptosis (부착 의존성)","분화","G2 정지"],1,"암세포는 부착 없이도 생존."],
["c20-ecm","압축력에 저항하는 ECM 성분은?",["Collagen fibril","GAG/proteoglycan 수화 젤","Fibronectin","Integrin"],1,"음전하 → 양이온·물 → 부피 큰 젤. Collagen은 장력."],
["c20-ecm","연골의 주성분 조합은?",["Collagen + aggrecan 젤","Keratin + plectin","Elastin + fibrin","Actin + myosin"],0,"장력(collagen) + 압축(aggrecan)."],
["c20-ecm","Integrin은 세포 바깥쪽에서만 활성화될 수 있다.","OX",1,"양방향 스위치: 어느 쪽에서 결합해도 활성화."],

["c20-epithelia","피부 표피의 상피 유형은?",["Simple columnar","Squamous","Cuboidal","Stratified"],3,"장 = columnar, 혈관·폐 = squamous, 신세관 = cuboidal."],
["c20-epithelia","Goblet cell이 점액을 분비하는 면은?",["Basal","Apical","Lateral","기저막"],1,"Apical = 내강 쪽 자유면."],
["c20-epithelia","모든 상피는 기저막(basal lamina) 위에 놓인다.","OX",0,"Basal 면이 기저막에 부착."],

["c20-junctions","Tight junction의 봉인 가닥을 이루는 단백질은?",["Cadherin","Claudin과 occludin","Integrin","Connexin"],1,"Claudin 종류가 통과 이온 선택성 결정."],
["c20-junctions","Tight junction의 두 기능은?",["봉인과 울타리","고정과 수축","통로와 신호","분비와 흡수"],0,"새지 않게 봉인 + 막단백질이 자기 면에 머물게 하는 울타리."],
["c20-junctions","장 흡수세포에서 tight junction의 울타리 기능이 무너지면?",["점액 분비 증가","Apical·basal 수송체가 섞여 한 방향 영양분 수송이 불가","세포가 분열을 멈춤","Gap junction이 닫힘"],1,"극성이 사라진다."],
["c20-junctions","Cadherin 결합에 필요한 이온은?",["Na⁺","K⁺","Ca²⁺","Mg²⁺"],2,"Ca²⁺ 제거 시 세포가 떨어진다."],
["c20-junctions","Cadherin + keratin으로 이루어진 세포–세포 접합은?",["Adherens junction","Desmosome","Hemidesmosome","Focal adhesion"],1,"Adherens는 cadherin + actin."],
["c20-junctions","Integrin + keratin으로 상피를 기저막에 고정하는 접합은?",["Desmosome","Hemidesmosome","Focal adhesion","Tight junction"],1,"Focal adhesion은 integrin + actin."],
["c20-junctions","상피판을 접어 신경관을 만드는 데 직접 관여하는 구조는?",["Desmosome","Adherens belt의 actin–myosin 수축","Gap junction","Hemidesmosome"],1,"띠를 조이면 판이 휜다. 실패 시 신경관 결손."],
["c20-junctions","Neural crest 세포가 신경관을 떠나 이동하는 과정을 설명하는 것은?",["N-cadherin을 잃고 EMT","Tight junction 강화","Integrin 상실","Gap junction 형성"],0,"Cadherin 교체로 선택적 부착이 바뀐다."],
["c20-junctions","Gap junction을 통과할 수 없는 것은?",["K⁺","포도당","cAMP","단백질"],3,"작은 분자(~1,000 Da 이하)만 통과."],
["c20-junctions","Gap junction은 항상 열려 있어 조절되지 않는다.","OX",1,"Dopamine 처리 후 dye가 한 세포에 머묾 → 닫힘."],
["c20-junctions","세포–기질 접합에 주로 쓰이는 부착 단백질은?",["Cadherin","Integrin","Claudin","Connexin"],1,"규칙: 세포–세포 = cadherin, 세포–기질 = integrin."],

["c20-renewal","조직 질서를 유지하는 3요소가 아닌 것은?",["세포 교신","선택적 부착","세포 기억","무제한 분열"],3,"+ 탄생 = 죽음의 균형."],
["c20-renewal","장 상피의 교체 주기는?",["3–6일","약 4개월","1년","평생"],0,"적혈구 약 4개월, 뉴런 평생."],
["c20-renewal","전구세포(precursor)가 5번 분열하면 줄기세포 분열 1회당 만들어지는 세포 수는?",["5","10","16","32"],3,"2⁵ = 32."],
["c20-renewal","줄기세포가 드물게 분열하고 전구세포가 증폭을 맡는 이점은?",["분화가 빨라진다","줄기세포에 돌연변이가 덜 쌓인다","세포가 커진다","Wnt가 필요 없다"],1,"수십 년 사는 줄기세포를 보호."],
["c20-renewal","장 crypt 바닥에서 줄기세포 분열을 유지하는 신호는?",["Wnt","Insulin","Cortisol","Fas ligand"],0,"Villus 위쪽에는 Wnt가 없어 분화."],
["c20-renewal","Lgr5⁺ 줄기세포 하나로 crypt–villus 오가노이드를 만들 때 필요한 것은?",["Wnt·EGF 같은 niche 신호 + 기저막 젤","Myc 과발현","방사선","Colchicine"],0,"Niche = 신호 + 기질."],
["c20-renewal","Till & McCulloch 실험에서 비장 집락 세포를 다른 쥐에 옮겼더니 새 집락이 생겼다. 이것이 보여주는 성질은?",["다능성","자기재생","말단분화","전분화능"],1,"집락 안의 여러 혈구는 다능성, 2차 집락은 자기재생."],
["c20-renewal","베를린 환자에서 HIV가 사라진 이유는?",["항바이러스제 지속","CCR5Δ32 동형접합 공여자 HSC로 면역계가 교체","백신","p53 활성"],1,"CCR5 = HIV 보조수용체."],
["c20-renewal","일란성 쌍둥이 골수 이식 후 백혈병이 재발한 것이 준 단서는?",["HLA가 필요 없다","공여 면역세포가 암을 공격하는 graft-versus-leukemia 효과","골수는 재생하지 않는다","백혈병은 유전이 아니다"],1,"'너무 같은' 골수는 암을 공격하지 못했다."],
["c20-renewal","간은 상시 줄기세포가 아니라 성숙세포가 필요할 때 다시 분열하여 재생한다.","OX",0,"On demand 방식."],

["c20-pluripotent","iPS 세포를 만드는 네 전사인자가 아닌 것은?",["Oct4","Sox2","Klf4","p53"],3,"Oct4, Sox2, Klf4, Myc."],
["c20-pluripotent","iPS 4인자 중 종양 위험의 원인이 되는 것은?",["Oct4","Sox2","Klf4","Myc"],3,"Myc는 종양유전자."],
["c20-pluripotent","ES 세포와 iPS 세포의 분화능은?",["Totipotent","Pluripotent","Multipotent","Unipotent"],1,"수정란만 totipotent(태반 포함)."],
["c20-pluripotent","조혈모세포의 분화능은?",["Totipotent","Pluripotent","Multipotent","Unipotent"],2,"한 조직(혈액) 안의 여러 유형."],
["c20-pluripotent","치료적 복제(therapeutic cloning)의 목적은?",["복제 동물 생산","환자 맞춤 ES 세포 획득","유전자 편집","Myc 제거"],1,"생식적 복제는 배아를 자궁에 넣어 개체(Dolly)를 만든다."],
["c20-pluripotent","Dolly 실험이 보여준 것은?",["분화된 세포는 유전체 일부를 잃는다","성체 체세포 핵도 개체 전체를 만들 수 있다","ES 세포는 태반을 만든다","iPS는 배아가 필요하다"],1,"분화는 유전체 손실이 아니라 발현 차이."],
["c20-pluripotent","오가노이드 형성의 핵심 원리는?",["외부에서 모양을 깎아낸다","세포가 배아처럼 스스로 조직화·접힘(self-organizing)","Myc 과발현","무작위 증식"],1,"배아 신호를 올바른 순서로 주면 스스로 형태 형성."],
["c20-pluripotent","iPS 세포의 장점은 환자 자신의 세포로 만들어 배아가 필요 없고 면역 거부가 적다는 것이다.","OX",0,"단 Myc로 인한 종양 위험은 주의."],

["c20-cancer","장에서 Wnt 경로가 계속 켜져 있는 돌연변이(예: APC 상실)의 결과로 예상되는 것은?",["Crypt 세포의 과다 증식 → 대장암 위험","장 상피 소실","세포 분화 촉진","Apoptosis 증가"],0,"Part 2 예고 질문의 답(교과서 기반)."],
["c20-cancer","종양억제유전자에 해당하는 것은?",["Ras","Myc","p53","Cyclin D 과발현"],2,"Rb, p53, APC 등 — 기능상실, 두 사본 모두 잃어야."],
["c20-cancer","E-cadherin 상실이 암 진행에서 갖는 의미는?",["세포 부착 강화","세포가 상피에서 떨어져 침윤·전이","분열 정지","Gap junction 증가"],1,"Neural crest의 EMT와 같은 원리."]
];

const QS = (() => {
  const cnt = {};
  return QRAW.map(r => {
    const sec = r[0];
    cnt[sec] = (cnt[sec] || 0) + 1;
    const ox = r[2] === "OX";
    return {id: sec + "-" + cnt[sec], sec, ch: +sec.slice(1, 3), q: r[1], c: ox ? ["O (맞다)", "X (틀리다)"] : r[2], a: r[3], x: r[4], ox};
  });
})();
