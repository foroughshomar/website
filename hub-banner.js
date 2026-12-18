// Hub banner v5 «نسل جدید و برتر حسابداری» — replaces the Simorgh Q&A promo on the home page.
// v6 (18 Dec 2026, Hamed): inserted right AFTER the company hero section on the home page (company box first,
// software banner second); the top pill removed; company hero height matched via .fs-home-hero.
// Approved design: fs-hub-design/variants/v5.html
(function () {
  var HOME = /^\/(?:(?:en|ar|elv)\/?)?$/;
  var HTML = "<a class=\"combo\" id=\"combo\" href=\"https://join.foroughshomar.ir/\"><svg class=\"bgart L\" viewBox=\"0 0 620 420\" preserveAspectRatio=\"xMidYMax meet\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs><radialGradient id=\"bgGlow\"><stop offset=\"0\" stop-color=\"#d4af37\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#d4af37\" stop-opacity=\"0\"/></radialGradient></defs><g class=\"px\" id=\"px-particles-l\"><circle cx=\"218.3\" cy=\"276.1\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.29\"/><circle cx=\"5.0\" cy=\"157.4\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.59\"/><circle cx=\"211.7\" cy=\"363.0\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.53\"/><circle cx=\"304.2\" cy=\"61.0\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.42\"/><circle cx=\"156.3\" cy=\"88.3\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.24\"/><circle cx=\"316.0\" cy=\"141.5\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.68\"/><circle cx=\"40.2\" cy=\"385.9\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.25\"/><circle cx=\"454.1\" cy=\"397.6\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.60\"/><circle cx=\"446.8\" cy=\"226.6\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.79\"/><circle cx=\"407.4\" cy=\"233.2\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.44\"/><circle cx=\"192.7\" cy=\"250.3\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.57\"/><circle cx=\"248.9\" cy=\"269.1\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.78\"/><circle cx=\"449.1\" cy=\"278.7\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.76\"/><circle cx=\"398.4\" cy=\"161.9\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.27\"/><circle cx=\"108.1\" cy=\"152.6\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.22\"/><circle cx=\"378.4\" cy=\"180.7\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.33\"/><circle cx=\"196.5\" cy=\"163.1\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.65\"/><circle cx=\"101.5\" cy=\"32.8\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.22\"/><circle cx=\"127.2\" cy=\"144.6\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.51\"/><circle cx=\"169.4\" cy=\"142.7\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.49\"/><circle cx=\"441.0\" cy=\"202.0\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.48\"/><circle cx=\"252.5\" cy=\"76.4\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.75\"/><circle cx=\"3.1\" cy=\"112.7\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.31\"/><circle cx=\"365.7\" cy=\"210.6\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.57\"/><circle cx=\"452.6\" cy=\"419.4\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.21\"/><circle cx=\"148.3\" cy=\"330.7\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.58\"/><circle cx=\"105.6\" cy=\"221.4\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.49\"/><circle cx=\"162.7\" cy=\"287.5\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.74\"/><circle cx=\"74.6\" cy=\"122.4\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.37\"/><circle cx=\"434.2\" cy=\"216.4\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.62\"/></g><g class=\"px\" id=\"px-wing\"><g opacity=\".9\"><path d=\"M260.0,420.0 A50,50 0 0 1 360.0,420.0\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"2.20\" opacity=\"0.85\"/><circle cx=\"274.6\" cy=\"384.6\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.85\"/><circle cx=\"310.0\" cy=\"370.0\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.85\"/><circle cx=\"345.4\" cy=\"384.6\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.85\"/><circle cx=\"360.0\" cy=\"420.0\" r=\"2\" fill=\"#d4af37\" opacity=\"0.85\"/><path d=\"M234.1,416.0 A76,76 0 0 1 385.8,414.7\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"2.05\" opacity=\"0.79\"/><circle cx=\"257.4\" cy=\"365.1\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.79\"/><circle cx=\"309.3\" cy=\"344.0\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.79\"/><circle cx=\"361.6\" cy=\"364.2\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.79\"/><circle cx=\"385.8\" cy=\"414.7\" r=\"2\" fill=\"#d4af37\" opacity=\"0.79\"/><path d=\"M208.6,409.3 A102,102 0 0 1 411.0,405.8\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"1.90\" opacity=\"0.73\"/><circle cx=\"241.1\" cy=\"344.8\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.73\"/><circle cx=\"308.2\" cy=\"318.0\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.73\"/><circle cx=\"376.2\" cy=\"342.4\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.73\"/><circle cx=\"411.0\" cy=\"405.8\" r=\"2\" fill=\"#d4af37\" opacity=\"0.73\"/><path d=\"M183.6,400.0 A128,128 0 0 1 435.2,393.4\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"1.75\" opacity=\"0.67\"/><circle cx=\"225.6\" cy=\"323.8\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.67\"/><circle cx=\"306.6\" cy=\"292.0\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.67\"/><circle cx=\"389.2\" cy=\"319.5\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.67\"/><circle cx=\"435.2\" cy=\"393.4\" r=\"2\" fill=\"#d4af37\" opacity=\"0.67\"/><path d=\"M159.4,388.0 A154,154 0 0 1 458.0,377.6\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"1.60\" opacity=\"0.61\"/><circle cx=\"211.0\" cy=\"302.0\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.61\"/><circle cx=\"304.6\" cy=\"266.1\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.61\"/><circle cx=\"400.5\" cy=\"295.4\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.61\"/><circle cx=\"458.0\" cy=\"377.6\" r=\"2\" fill=\"#d4af37\" opacity=\"0.61\"/><path d=\"M136.1,373.4 A180,180 0 0 1 479.1,358.4\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"1.45\" opacity=\"0.55\"/><circle cx=\"197.3\" cy=\"279.6\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.55\"/><circle cx=\"302.1\" cy=\"240.2\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.55\"/><circle cx=\"410.0\" cy=\"270.3\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.55\"/><circle cx=\"479.1\" cy=\"358.4\" r=\"2\" fill=\"#d4af37\" opacity=\"0.55\"/><path d=\"M114.1,356.3 A206,206 0 0 1 498.2,336.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"1.30\" opacity=\"0.49\"/><circle cx=\"184.6\" cy=\"256.6\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.49\"/><circle cx=\"299.2\" cy=\"214.3\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.49\"/><circle cx=\"417.6\" cy=\"244.4\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.49\"/><circle cx=\"498.2\" cy=\"336.2\" r=\"2\" fill=\"#d4af37\" opacity=\"0.49\"/><path d=\"M93.4,336.9 A232,232 0 0 1 514.8,311.1\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"1.15\" opacity=\"0.43\"/><circle cx=\"172.8\" cy=\"232.9\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.43\"/><circle cx=\"295.8\" cy=\"188.4\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.43\"/><circle cx=\"423.4\" cy=\"217.6\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.43\"/><circle cx=\"514.8\" cy=\"311.1\" r=\"2\" fill=\"#d4af37\" opacity=\"0.43\"/><path d=\"M74.3,315.1 A258,258 0 0 1 528.8,283.3\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"1.00\" opacity=\"0.37\"/><circle cx=\"162.0\" cy=\"208.7\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.37\"/><circle cx=\"292.0\" cy=\"162.6\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.37\"/><circle cx=\"427.1\" cy=\"190.1\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.37\"/><circle cx=\"528.8\" cy=\"283.3\" r=\"2\" fill=\"#d4af37\" opacity=\"0.37\"/><path d=\"M57.0,291.1 A284,284 0 0 1 539.8,253.1\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.85\" opacity=\"0.31\"/><circle cx=\"152.2\" cy=\"183.9\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.31\"/><circle cx=\"287.7\" cy=\"136.9\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.31\"/><circle cx=\"428.9\" cy=\"162.1\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.2\" opacity=\"0.31\"/><circle cx=\"539.8\" cy=\"253.1\" r=\"2\" fill=\"#d4af37\" opacity=\"0.31\"/></g><circle cx=\"310\" cy=\"400\" r=\"2.2\" fill=\"#e8c96a\" opacity=\"0.78\"/><circle cx=\"310\" cy=\"380\" r=\"2.2\" fill=\"#e8c96a\" opacity=\"0.66\"/><circle cx=\"310\" cy=\"360\" r=\"2.2\" fill=\"#e8c96a\" opacity=\"0.54\"/><circle cx=\"310\" cy=\"340\" r=\"2.2\" fill=\"#e8c96a\" opacity=\"0.42000000000000004\"/><circle cx=\"310\" cy=\"420\" r=\"9\" fill=\"#0b1f3a\" stroke=\"#e8c96a\" stroke-width=\"2\"/><circle cx=\"310\" cy=\"420\" r=\"3.5\" fill=\"#fff6d8\"/></g></svg><svg class=\"bgart R\" viewBox=\"0 0 460 420\" preserveAspectRatio=\"xMaxYMid meet\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\"><defs><radialGradient id=\"bgGlow\"><stop offset=\"0\" stop-color=\"#d4af37\" stop-opacity=\".22\"/><stop offset=\"1\" stop-color=\"#d4af37\" stop-opacity=\"0\"/></radialGradient></defs><g class=\"px\" id=\"px-particles-r\"><circle cx=\"75.9\" cy=\"289.7\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.49\"/><circle cx=\"99.4\" cy=\"332.9\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.50\"/><circle cx=\"108.6\" cy=\"1.3\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.76\"/><circle cx=\"197.0\" cy=\"60.9\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.75\"/><circle cx=\"319.2\" cy=\"183.5\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.57\"/><circle cx=\"15.7\" cy=\"138.2\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.62\"/><circle cx=\"298.5\" cy=\"393.9\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.29\"/><circle cx=\"376.1\" cy=\"52.4\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.47\"/><circle cx=\"253.9\" cy=\"144.0\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.29\"/><circle cx=\"305.9\" cy=\"197.4\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.24\"/><circle cx=\"90.8\" cy=\"283.0\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.27\"/><circle cx=\"219.1\" cy=\"347.3\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.40\"/><circle cx=\"67.2\" cy=\"225.0\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.42\"/><circle cx=\"207.6\" cy=\"162.0\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.43\"/><circle cx=\"12.3\" cy=\"39.2\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.20\"/><circle cx=\"32.3\" cy=\"251.7\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.54\"/><circle cx=\"146.6\" cy=\"411.6\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.31\"/><circle cx=\"78.2\" cy=\"146.2\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.41\"/><circle cx=\"274.7\" cy=\"128.8\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.30\"/><circle cx=\"424.6\" cy=\"73.1\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.42\"/><circle cx=\"314.3\" cy=\"283.9\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.44\"/><circle cx=\"455.0\" cy=\"403.8\" r=\"0.8\" fill=\"#e8c96a\" opacity=\"0.73\"/><circle cx=\"225.8\" cy=\"157.7\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.76\"/><circle cx=\"113.1\" cy=\"236.0\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.68\"/><circle cx=\"356.0\" cy=\"202.9\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.23\"/><circle cx=\"118.7\" cy=\"121.7\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.35\"/><circle cx=\"181.5\" cy=\"365.6\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.79\"/><circle cx=\"343.1\" cy=\"201.2\" r=\"1.5\" fill=\"#e8c96a\" opacity=\"0.28\"/><circle cx=\"299.1\" cy=\"382.8\" r=\"2.0\" fill=\"#e8c96a\" opacity=\"0.22\"/><circle cx=\"97.6\" cy=\"352.1\" r=\"1.1\" fill=\"#e8c96a\" opacity=\"0.73\"/></g><g class=\"px\" id=\"px-circuit\"><path d=\"M213.0,156.8 L183.7,156.8 L183.7,183.6\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\"0.38\"/><circle cx=\"183.7\" cy=\"183.6\" r=\"2.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\".45\"/><rect x=\"211.0\" y=\"154.8\" width=\"4\" height=\"4\" fill=\"#d4af37\" opacity=\".4\"/><path d=\"M37.2,232.8 L92.2,232.8 L92.2,253.7 L159.7,253.7 L159.7,233.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\"0.19\"/><circle cx=\"159.7\" cy=\"233.2\" r=\"2.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\".45\"/><rect x=\"35.2\" y=\"230.8\" width=\"4\" height=\"4\" fill=\"#d4af37\" opacity=\".4\"/><path d=\"M60.9,366.1 L84.1,366.1 L84.1,323.5 L18.1,323.5 L18.1,362.1\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\"0.38\"/><circle cx=\"18.1\" cy=\"362.1\" r=\"2.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\".45\"/><rect x=\"58.9\" y=\"364.1\" width=\"4\" height=\"4\" fill=\"#d4af37\" opacity=\".4\"/><path d=\"M355.4,382.8 L321.3,382.8 L321.3,360.8 L257.4,360.8\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\"0.38\"/><circle cx=\"257.4\" cy=\"360.8\" r=\"2.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\".45\"/><rect x=\"353.4\" y=\"380.8\" width=\"4\" height=\"4\" fill=\"#d4af37\" opacity=\".4\"/><path d=\"M389.1,58.4 L347.8,58.4 L347.8,9.7\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\"0.21\"/><circle cx=\"347.8\" cy=\"9.7\" r=\"2.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\".45\"/><rect x=\"387.1\" y=\"56.4\" width=\"4\" height=\"4\" fill=\"#d4af37\" opacity=\".4\"/><path d=\"M266.2,376.0 L229.7,376.0 L229.7,356.4\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\"0.29\"/><circle cx=\"229.7\" cy=\"356.4\" r=\"2.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\".9\" opacity=\".45\"/><rect x=\"264.2\" y=\"374.0\" width=\"4\" height=\"4\" fill=\"#d4af37\" opacity=\".4\"/></g><g class=\"px\" id=\"px-feather\"><line x1=\"400.0\" y1=\"440.0\" x2=\"205.8\" y2=\"20.9\" stroke=\"#d4af37\" stroke-width=\"2.0\" stroke-linecap=\"round\"/><path d=\"M391.2,421.1 Q377.8,427.3 357.5,418.8\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.65\"/><path d=\"M391.2,421.1 Q404.7,414.9 411.2,393.9\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.55\"/><path d=\"M376.6,389.5 Q357.2,398.5 328.0,386.2\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.69\"/><path d=\"M376.6,389.5 Q396.0,380.6 405.5,350.3\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.39\"/><path d=\"M362.0,358.0 Q341.5,367.5 310.5,354.4\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.81\"/><circle cx=\"336.3\" cy=\"356.2\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M362.0,358.0 Q382.5,348.5 392.6,316.4\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.49\"/><circle cx=\"377.3\" cy=\"337.2\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M347.4,326.5 Q323.3,337.6 286.8,322.3\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.90\"/><path d=\"M347.4,326.5 Q371.5,315.3 383.3,277.6\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.61\"/><path d=\"M332.8,294.9 Q303.7,308.4 259.7,289.9\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.61\"/><circle cx=\"296.3\" cy=\"292.4\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M332.8,294.9 Q361.9,281.4 376.1,236.0\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.70\"/><circle cx=\"354.4\" cy=\"265.4\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M318.2,263.4 Q292.0,275.5 252.6,258.9\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.70\"/><path d=\"M318.2,263.4 Q344.3,251.3 357.1,210.5\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.83\"/><path d=\"M303.5,231.8 Q275.5,244.8 233.2,227.0\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.76\"/><circle cx=\"268.4\" cy=\"229.4\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M303.5,231.8 Q331.6,218.9 345.3,175.0\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.72\"/><circle cx=\"324.4\" cy=\"203.4\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M288.9,200.3 Q264.5,211.6 227.6,196.1\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.77\"/><path d=\"M288.9,200.3 Q313.4,189.0 325.4,150.8\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.68\"/><path d=\"M274.3,168.8 Q250.6,179.8 214.8,164.7\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.37\"/><circle cx=\"244.6\" cy=\"166.7\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M274.3,168.8 Q298.0,157.8 309.6,120.7\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.83\"/><circle cx=\"292.0\" cy=\"144.8\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M259.7,137.2 Q238.2,147.2 205.8,133.5\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.75\"/><path d=\"M259.7,137.2 Q281.2,127.3 291.7,93.7\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.83\"/><path d=\"M245.1,105.7 Q226.8,114.2 199.2,102.5\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.86\"/><circle cx=\"222.1\" cy=\"104.1\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M245.1,105.7 Q263.3,97.2 272.3,68.7\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.57\"/><circle cx=\"258.7\" cy=\"87.2\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M230.5,74.2 Q217.4,80.2 197.8,71.9\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.59\"/><path d=\"M230.5,74.2 Q243.5,68.1 249.9,47.8\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.86\"/><path d=\"M215.8,42.6 Q210.3,45.2 201.9,41.7\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.40\"/><circle cx=\"208.9\" cy=\"42.1\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><path d=\"M215.8,42.6 Q221.4,40.0 224.1,31.4\" fill=\"none\" stroke=\"#d4af37\" stroke-width=\"0.98\" opacity=\"0.42\"/><circle cx=\"220.0\" cy=\"37.0\" r=\"1.6\" fill=\"#d4af37\" opacity=\".6\"/><line x1=\"357.5\" y1=\"418.8\" x2=\"328.0\" y2=\"386.2\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><line x1=\"405.5\" y1=\"350.3\" x2=\"392.6\" y2=\"316.4\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><line x1=\"286.8\" y1=\"322.3\" x2=\"259.7\" y2=\"289.9\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><line x1=\"376.1\" y1=\"236.0\" x2=\"357.1\" y2=\"210.5\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><line x1=\"233.2\" y1=\"227.0\" x2=\"227.6\" y2=\"196.1\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><line x1=\"325.4\" y1=\"150.8\" x2=\"309.6\" y2=\"120.7\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><line x1=\"205.8\" y1=\"133.5\" x2=\"199.2\" y2=\"102.5\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><line x1=\"272.3\" y1=\"68.7\" x2=\"249.9\" y2=\"47.8\" stroke=\"#d4af37\" stroke-width=\".6\" opacity=\".35\"/><circle cx=\"357.5\" cy=\"418.8\" r=\"2.5\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"411.2\" cy=\"393.9\" r=\"2.9\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"328.0\" cy=\"386.2\" r=\"2.7\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"405.5\" cy=\"350.3\" r=\"2.8\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"310.5\" cy=\"354.4\" r=\"3.1\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"392.6\" cy=\"316.4\" r=\"3.6\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"286.8\" cy=\"322.3\" r=\"3.7\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"383.3\" cy=\"277.6\" r=\"3.8\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"259.7\" cy=\"289.9\" r=\"2.5\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"376.1\" cy=\"236.0\" r=\"3.7\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"252.6\" cy=\"258.9\" r=\"3.1\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"357.1\" cy=\"210.5\" r=\"2.5\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"233.2\" cy=\"227.0\" r=\"3.1\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"233.2\" cy=\"227.0\" r=\"1.4\" fill=\"#d4af37\"/><circle cx=\"345.3\" cy=\"175.0\" r=\"2.3\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"227.6\" cy=\"196.1\" r=\"3.8\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"227.6\" cy=\"196.1\" r=\"1.7\" fill=\"#d4af37\"/><circle cx=\"325.4\" cy=\"150.8\" r=\"3.5\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"214.8\" cy=\"164.7\" r=\"2.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"214.8\" cy=\"164.7\" r=\"1.1\" fill=\"#d4af37\"/><circle cx=\"309.6\" cy=\"120.7\" r=\"3.4\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"205.8\" cy=\"133.5\" r=\"2.3\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"291.7\" cy=\"93.7\" r=\"2.3\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"199.2\" cy=\"102.5\" r=\"2.7\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"272.3\" cy=\"68.7\" r=\"3.8\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"197.8\" cy=\"71.9\" r=\"3.8\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"197.8\" cy=\"71.9\" r=\"1.7\" fill=\"#d4af37\"/><circle cx=\"249.9\" cy=\"47.8\" r=\"2.3\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"201.9\" cy=\"41.7\" r=\"2.3\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/><circle cx=\"201.9\" cy=\"41.7\" r=\"1.0\" fill=\"#d4af37\"/><circle cx=\"224.1\" cy=\"31.4\" r=\"2.9\" fill=\"#0b1f3a\" stroke=\"#d4af37\" stroke-width=\"1.1\"/></g></svg><span class=\"shade\"></span><span class=\"in\">\n<h2>نسل جدید و برتر <em>حسابداری</em></h2>\n<span class=\"logos\">\n <span class=\"lg for\"><span class=\"ring\"><img src=\"/brand/hub-forough-logo.png\" alt=\"فروغ شمار\" width=\"92\" height=\"92\" loading=\"lazy\"></span><b>فروغ شمار</b><small>حسابداری هوشمند کسب‌وکار</small></span>\n <span class=\"plus\">+</span>\n <span class=\"lg sim\"><span class=\"ring\"><img src=\"/brand/hub-sim-logo.png\" alt=\"سیمرغ\" width=\"92\" height=\"92\" loading=\"lazy\"></span><b>سیمرغ</b><small>دستیار هوشمند حقوقی و مالی</small></span>\n</span>\n<span class=\"cta\">ورود / ساخت حساب ←</span>\n</span></a>";
  function isHome() { var p = location.pathname; return HOME.test(p) || p === '/index.html'; }
  function css() {
    if (document.getElementById('fs-hub-css')) return;
    var l = document.createElement('link'); l.id = 'fs-hub-css'; l.rel = 'stylesheet'; l.href = '/hub-banner.css';
    document.head.appendChild(l);
  }
  function place() {
    if (!isHome()) return;
    var main = document.querySelector('main'); if (!main) return;
    var hero = main.querySelector(':scope > section'); if (!hero || !hero.querySelector('h1')) return;
    css();
    if (!hero.classList.contains('fs-home-hero')) hero.classList.add('fs-home-hero');
    var b = document.getElementById('combo');
    if (b) {
      /* keep the banner right after the company hero (e.g. if React re-rendered main) */
      if (b.previousElementSibling !== hero) hero.parentNode.insertBefore(b, hero.nextSibling);
      return;
    }
    var t = document.createElement('template'); t.innerHTML = HTML.trim();
    b = t.content.firstElementChild;
    hero.parentNode.insertBefore(b, hero.nextSibling);
    motion(b);
    constellation(b);
  }
  function motion(banner) {
    /* Feather (#px-feather) and concentric arcs (#px-wing) stay still. Pointer parallax is only the dot fields and the circuit. */
    var groups = [].slice.call(banner.querySelectorAll('#px-particles-l, #px-particles-r, #px-circuit'));
    if (!groups.length || !window.requestAnimationFrame) return;
    var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
    var MAX = 4, GAIN = 0.035, DECAY = 0.90, EASE = 0.08;
    var tx = 0, ty = 0, cx = 0, cy = 0, lx = null, ly = null, inside = false, raf = null;
    function allowed(e) { return (!fine || fine.matches) && !(reduce && reduce.matches) && (!e || e.pointerType === 'mouse'); }
    function clamp(v) { return Math.max(-MAX, Math.min(MAX, v)); }
    function apply() {
      for (var i = 0; i < groups.length; i++) {
        var depth = 1; /* same as approved v5: every .px group moves together */
        groups[i].style.transform = 'translate(' + (cx * depth).toFixed(2) + 'px,' + (cy * depth).toFixed(2) + 'px)';
      }
    }
    function tick() {
      if (inside) { tx *= DECAY; ty *= DECAY; }
      cx += (tx - cx) * EASE; cy += (ty - cy) * EASE;
      if (!inside && Math.abs(cx) < 0.02 && Math.abs(cy) < 0.02 && Math.abs(tx) < 0.02 && Math.abs(ty) < 0.02) { cx = cy = 0; apply(); raf = null; return; }
      apply(); raf = requestAnimationFrame(tick);
    }
    function start() { if (!raf) raf = requestAnimationFrame(tick); }
    banner.addEventListener('pointerenter', function (e) { if (!allowed(e)) return; inside = true; lx = e.clientX; ly = e.clientY; });
    banner.addEventListener('pointermove', function (e) {
      if (!allowed(e)) return;
      if (!inside) { inside = true; lx = e.clientX; ly = e.clientY; return; }
      var dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      tx = clamp(tx - dx * GAIN); ty = clamp(ty - dy * GAIN); start();
    });
    function leave() { inside = false; lx = ly = null; tx = 0; ty = 0; start(); }
    banner.addEventListener('pointerleave', leave);
    banner.addEventListener('pointercancel', leave);
  }
  /* Dots and their connecting lines drift on slow Lissajous paths. The feather and the semicircle arcs are not touched. */
  function constellation(banner) {
    if (banner.getAttribute('data-fs-drift')) return;
    banner.setAttribute('data-fs-drift', '1');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
    var dots = [], links = [], originals = [];
    function collect(id) {
      var g = banner.querySelector(id); if (!g) return;
      var cs = g.querySelectorAll('circle');
      for (var i = 0; i < cs.length; i++) {
        var c = cs[i];
        dots.push({
          el: c, cx: parseFloat(c.getAttribute('cx')), cy: parseFloat(c.getAttribute('cy')),
          ax: 6 + (i % 5) * 2.2, ay: 5 + (i % 4) * 1.8,
          p1: (i * 2.399) % 6.283185, p2: (i * 1.713 + 0.85) % 6.283185,
          w1: 6.283185 / (22000 + (i % 8) * 2100),
          w2: 6.283185 / (28000 + (i % 6) * 2400)
        });
      }
    }
    collect('#px-particles-l');
    collect('#px-particles-r');
    var circuit = banner.querySelector('#px-circuit');
    if (circuit) {
      var paths = circuit.querySelectorAll('path');
      var marks = [].slice.call(circuit.querySelectorAll('circle, rect'));
      function center(m) {
        if (m.tagName.toLowerCase() === 'circle') return [parseFloat(m.getAttribute('cx')), parseFloat(m.getAttribute('cy'))];
        return [parseFloat(m.getAttribute('x')) + parseFloat(m.getAttribute('width') || 4) / 2, parseFloat(m.getAttribute('y')) + parseFloat(m.getAttribute('height') || 4) / 2];
      }
      function near(x, y) {
        var best = null, bd = 49;
        for (var i = 0; i < marks.length; i++) {
          var p = center(marks[i]), d = (p[0] - x) * (p[0] - x) + (p[1] - y) * (p[1] - y);
          if (d < bd) { bd = d; best = marks[i]; }
        }
        return best;
      }
      for (var pi = 0; pi < paths.length; pi++) {
        var raw = paths[pi].getAttribute('d'), pts = [], mm, re = /[ML]\s*([\d.]+)\s*,\s*([\d.]+)/g;
        while ((mm = re.exec(raw))) pts.push({ x: parseFloat(mm[1]), y: parseFloat(mm[2]), node: near(parseFloat(mm[1]), parseFloat(mm[2])) });
        originals.push({ path: paths[pi], d: raw, nodes: pts });
        links.push({
          path: paths[pi], pts: pts,
          ax: 8 + (pi % 3) * 3, ay: 6 + (pi % 4) * 2.2,
          p1: pi * 2.17, p2: pi * 1.53 + 1.1,
          w1: 6.283185 / (24000 + pi * 2600),
          w2: 6.283185 / (32000 + pi * 2200)
        });
      }
    }
    function restore() {
      for (var i = 0; i < dots.length; i++) { dots[i].el.setAttribute('cx', dots[i].cx); dots[i].el.setAttribute('cy', dots[i].cy); }
      for (var j = 0; j < originals.length; j++) {
        originals[j].path.setAttribute('d', originals[j].d);
        for (var k = 0; k < originals[j].nodes.length; k++) {
          var pt = originals[j].nodes[k]; if (!pt.node) continue;
          if (pt.node.tagName.toLowerCase() === 'circle') { pt.node.setAttribute('cx', pt.x); pt.node.setAttribute('cy', pt.y); }
          else {
            var w = parseFloat(pt.node.getAttribute('width') || 4), h = parseFloat(pt.node.getAttribute('height') || 4);
            pt.node.setAttribute('x', pt.x - w / 2); pt.node.setAttribute('y', pt.y - h / 2);
          }
        }
      }
    }
    var raf = 0, visible = true;
    function frame(now) {
      raf = 0;
      if (!visible || document.hidden || (reduce && reduce.matches)) return;
      var t = now || 0;
      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.el.setAttribute('cx', (d.cx + d.ax * Math.sin(t * d.w1 + d.p1)).toFixed(2));
        d.el.setAttribute('cy', (d.cy + d.ay * Math.sin(t * d.w2 + d.p2)).toFixed(2));
      }
      for (var j = 0; j < links.length; j++) {
        var L = links[j], dx = L.ax * Math.sin(t * L.w1 + L.p1), dy = L.ay * Math.sin(t * L.w2 + L.p2), dstr = '';
        for (var k = 0; k < L.pts.length; k++) {
          var pt = L.pts[k];
          var x = pt.x + dx + 3.2 * Math.sin(t * L.w2 * 1.37 + L.p2 + k * 0.85);
          var y = pt.y + dy + 2.6 * Math.sin(t * L.w1 * 1.19 + L.p1 + k * 1.05);
          dstr += (k ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
          if (!pt.node) continue;
          if (pt.node.tagName.toLowerCase() === 'circle') { pt.node.setAttribute('cx', x.toFixed(2)); pt.node.setAttribute('cy', y.toFixed(2)); }
          else {
            var rw = parseFloat(pt.node.getAttribute('width') || 4), rh = parseFloat(pt.node.getAttribute('height') || 4);
            pt.node.setAttribute('x', (x - rw / 2).toFixed(2)); pt.node.setAttribute('y', (y - rh / 2).toFixed(2));
          }
        }
        L.path.setAttribute('d', dstr);
      }
      raf = requestAnimationFrame(frame);
    }
    function start() { if (!raf && visible && !document.hidden && !(reduce && reduce.matches)) raf = requestAnimationFrame(frame); }
    function stop(reset) { if (raf) cancelAnimationFrame(raf); raf = 0; if (reset) restore(); }
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); else stop(false); }, { threshold: 0 }).observe(banner);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(false); else start(); });
    if (reduce) reduce.addEventListener('change', function () { if (reduce.matches) stop(true); else start(); });
    start();
  }
  function go() { place(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(go, 1500);
  if (window.MutationObserver) {
    var pend = false;
    new MutationObserver(function () { if (pend) return; pend = true; setTimeout(function () { pend = false; go(); }, 80); })
      .observe(document.documentElement, { childList: true, subtree: true });
  }
})();
