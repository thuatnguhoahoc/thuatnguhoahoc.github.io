const TERMS = [
    {
      sterm: "Màn huỳnh quang (Fluorescent screens)",
      vterm: "Màn huỳnh quang",
      eterm: "Fluorescent screens",
      pron: "/ˌflɔːˈresnt skriːnz/",
      subpage: "fluorescent-screens",
      vdef: "Loại màn hình hoặc bề mặt có khả năng phát ra ánh sáng huỳnh quang khi được kích thích bởi các tia bức xạ như tia tử ngoại, tia X hoặc dòng điện. Được sử dụng trong thí nghiệm của Thomson và Rutherford để khám phá cấu tạo và thành phần nguyên tử.",
      edef: "A type of display or surface capable of emitting fluorescent light when stimulated by radiation such as ultraviolet rays, X-rays, or electric current; used by Thomson and Rutherford in atomic structure experiments.",
      exam: "The electrons are accelerated toward the fluorescent screen by the high positive voltage applied to the anode."
    },
    {
      sterm: "Cực dương (Anode)",
      vterm: "Cực dương",
      eterm: "Anode",
      pron: "/ˈæn.əʊd/",
      subpage: "anode",
      vdef: "Điện cực xảy ra phản ứng oxi hóa, liên quan đến việc các nguyên tử nhường electron.",
      edef: "The electrode where oxidation reactions occur, involving atoms giving up electrons.",
      exam: "During electrolysis, negative ions move to the anode, where they lose electrons."
    },
    {
      sterm: "Cực âm (Cathode)",
      vterm: "Cực âm",
      eterm: "Cathode",
      pron: "/ˈkæθ.əʊd/",
      subpage: "cathode",
      vdef: "Điện cực xảy ra phản ứng khử, trong đó các nguyên tử thu được electron.",
      edef: "The electrode where a reduction reaction occurs, in which atoms receive electrons.",
      exam: "Electrons are released from the heated cathode."
    },
    {
      sterm: "Hạt nhân nguyên tử (Nucleus)",
      vterm: "Hạt nhân nguyên tử",
      eterm: "Nucleus",
      pron: "/ˈnjuː.kli.əs/",
      subpage: "nucleus",
      vdef: "Thành phần nằm ở tâm của nguyên tử, chứa các proton mang điện tích dương và các neutron không mang điện.",
      edef: "A component located at the center of the atom containing positively charged protons and uncharged neutrons.",
      exam: "Both protons and neutrons are in the nucleus."
    },
    {
      sterm: "Vỏ nguyên tử (Electron shell)",
      vterm: "Vỏ nguyên tử",
      eterm: "Electron shell",
      pron: "/iˈlek.trɒn ʃel/",
      subpage: "electron-shell",
      vdef: "Vùng không gian xung quanh hạt nhân, nơi các electron chuyển động.",
      edef: "The region of space surrounding the nucleus where electrons move.",
      exam: "Electronegativity can change depending on the number of electron shells."
    },
    {
      sterm: "Hạt electron (Electron)",
      vterm: "Hạt electron",
      eterm: "Electron",
      pron: "/iˈlek.trɒn/",
      subpage: "electron",
      vdef: "Hạt mang điện tích âm (-1), nằm ở vỏ nguyên tử.",
      edef: "A particle carrying a negative charge (-1), located in the atomic electron shell.",
      exam: "The number of protons equals the number of electrons."
    },
    {
      sterm: "Hạt proton (Proton)",
      vterm: "Hạt proton",
      eterm: "Proton",
      pron: "/ˈprəʊ.tɒn/",
      subpage: "proton",
      vdef: "Hạt mang điện tích dương (+1), nằm ở hạt nhân nguyên tử.",
      edef: "A particle carrying a positive charge (+1), located in the atomic nucleus.",
      exam: "The mass of an atom depends on the number of protons and neutrons."
    },
    {
      sterm: "Hạt neutron (Neutron)",
      vterm: "Hạt neutron",
      eterm: "Neutron",
      pron: "/ˈnjuː.trɒn/",
      subpage: "neutron",
      vdef: "Hạt không mang điện tích, nằm ở hạt nhân nguyên tử.",
      edef: "A particle with no electrical charge, located in the atomic nucleus.",
      exam: "Neutrons don’t have electric charges."
    },
    {
      sterm: "Chùm hạt alpha (Alpha particle beam)",
      vterm: "Chùm hạt alpha",
      eterm: "Alpha particle beam",
      pron: "/ˈæl.fə ˈpɑː.tɪ.kəl biːm/",
      subpage: "alpha-particle-beam",
      vdef: "Dòng chuyển động của nhiều hạt alpha, thường được phát ra từ máy gia tốc hoặc quá trình phân rã phóng xạ; được Rutherford dùng để bắn phá lá vàng và hạt nhân nguyên tử nitrogen.",
      edef: "A stream of multiple alpha particles, typically emitted from particle accelerators or radioactive decay processes, used by Rutherford to bombard gold foil and nitrogen nuclei.",
      exam: "Alpha particles are emitted from the nucleus of heavy atoms."
    },
    {
      sterm: "Cấu tạo rỗng (Hollow structure)",
      vterm: "Cấu tạo rỗng",
      eterm: "Hollow structure",
      pron: "/ˈhɒl.əʊ ˈstrʌk.tʃər/",
      subpage: "hollow-structure",
      vdef: "Nguyên tử không đặc khít mà phần lớn thể tích của nó là khoảng không gian trống nằm giữa hạt nhân và lớp vỏ electron.",
      edef: "An atom is not densely packed; rather, the majority of its volume consists of empty space located between the nucleus and the electron shell.",
      exam: "Atoms have hollow structures."
    },
    {
      sterm: "Điện tích dương (Positive charge)",
      vterm: "Điện tích dương",
      eterm: "Positive charge",
      pron: "/ˈpɒz.ə.tɪv tʃɑːdʒ/",
      subpage: "positive-charge",
      vdef: "Đặc trưng của hạt proton nằm trong hạt nhân nguyên tử; số lượng proton quyết định điện tích dương của hạt nhân.",
      edef: "A characteristic of protons located within an atomic nucleus; the number of protons determines the positive charge of the nucleus.",
      exam: "Protons have positive charge."
    },
    {
      sterm: "Điện tích âm (Negative electric charge)",
      vterm: "Điện tích âm",
      eterm: "Negative electric charge",
      pron: "/ˈneɡ.ə.tɪv iˈlek.trɪk tʃɑːdʒ/",
      subpage: "negative-electric-charge",
      vdef: "Đặc trưng của hạt electron chuyển động ở lớp vỏ nguyên tử.",
      edef: "A characteristic of electrons moving within the electron shells of an atom.",
      exam: "Electrons have negative charge."
    },
    {
      sterm: "Điện tích tương đối (Relative electric charge)",
      vterm: "Điện tích tương đối",
      eterm: "Relative electric charge",
      pron: "/ˈrel.ə.tɪv iˈlek.trɪk tʃɑːdʒ/",
      subpage: "relative-electric-charge",
      vdef: "Giá trị điện tích của một hạt (như proton, electron, neutron hoặc ion) được quy đổi theo đơn vị điện tích nguyên tố.",
      edef: "The electric charge value of a particle (such as a proton, electron, neutron, or ion) expressed in terms of the elementary charge unit.",
      exam: "Protons have the relative charge of +1."
    }
];
