# Vi Vu — Codex Project Context and Working Instructions

## Ngôi sao chỉ dành cho chọn trip/list chuyến đi — 17/12/2026, đính chính

- User chốt icon ngôi sao CHỈ dùng ở select trip và list Chuyến đi. AppSelect (form/filter/compact), AppSelectInput searchable và AppSelectSheet dùng lại CheckRounded xanh; checkbox multiselect/nền selected xanh nhạt giữ nguyên. AppSelectedIndicator chỉ còn hai caller TripSwitcherResults và TripCompactCard. Đây là phạm vi mới nhất, thay hướng dùng ngôi sao cho mọi select trong lịch sử bên dưới. Sửa base thay từng feature để dropdown sắp xếp/ngày/danh mục/trạng thái và các ô khác đồng bộ. Scoped ESLint/TypeScript/diff check và 3select-menu tests đạt; chưa browser/thiết bị.

## Dropdown Ngày trong chuyến đi ở gợi ý địa điểm — 17/12/2026

- User yêu cầu ô Ngày trong chuyến đi ở sheet Chọn ngày tham quan mở dropdown thay sheet. TripPlaceSuggestions AppSelect day thêm mobilePresentation=dropdown: giữ sheet cha, danh sách/ngày đang chọn/onChange/Hủy/Tiếp tục và flow thêm hoạt động. Dùng placement/selected indicator chung, không thêm sheet lồng; menu tự cuộn khi ít chỗ. Scoped ESLint/TypeScript/diff check đạt; không thêm tests cho một prop presentation, chưa browser/thiết bị.

## Icon selected ngôi sao như list Chuyến đi — 17/12/2026

- User gửi icon ngôi sao trắng/ô xanh bo góc đang dùng ở TripCompactCard và yêu cầu thay check trong select. Tách đúng StarRounded16px + padding2px + selectedSurface/radius-badge thành AppSelectedIndicator dùng chung; TripCompactCard dùng lại component để không lệch mẫu. Thay tick ở AppSelect form/filter/compact, AppSelectInput searchable, AppSelectSheet và TripSwitcherResults; giữ nền dropdown xanh nhạt, checkbox multiselect, avatars/icons, values/callbacks và aria-selected/pressed/current.
- Indicator aria-hidden vì option đã có ngữ nghĩa selected. data-selection-icon loại riêng glyph khỏi rule tô primary chung của dropdown để ngôi sao giữ chữ trắng của selectedSurface. Dùng component/chất liệu hiện có thay vẽ icon mới; glyph chung20px giúp đồng bộ với list trip. Scoped ESLint/TypeScript/diff check và 3select-menu tests đạt; không thêm test style nhỏ, chưa browser/thiết bị.

## Căn giữa dọc status với header chi tiết hoạt động — 17/12/2026

- User chỉ ra status lệch lên trên: AppStatusChip mặc định alignSelf=flex-start, đè alignItems=center của DialogTitle. ActivityDetailDialog override alignSelf=center riêng chip header, giữ end right/size/tone. Sửa đúng thuộc tính thay padding/margin/translate; không đổi căn chip nơi khác. Scoped ESLint/TypeScript/diff check đạt; chưa browser/thiết bị.

## Selected nhẹ cho dropdown chuyến đi — 17/12/2026

- User gửi ảnh trip switcher vẫn chọn xanh đậm. TripSwitcherResults dùng AppButton selected nên không nhận style MenuItem đã sửa. Chuyển các option sang dropdownSelectedSurface dùng chung, aria-pressed/aria-current giữ ngữ nghĩa, tick primary và metadata text.secondary. data-liquid-skip trên option tránh lớp kính/nền selected của button đè lại màu dropdown; header trigger/các nút Thành viên/Tạo chuyến đi giữ nguyên Liquid.
- Reuse helper thay màu tự viết để đồng bộ dropdown finance/search/plain và theme/dark/forced-colors. Giữ kích thước64px/avatar/label/dates/onSelect/tìm kiếm/pagination; chỉ bỏ độ bóng của option để selected nhẹ đúng mẫu. Scoped ESLint/TypeScript/diff check đạt; không thêm test style nhỏ, chưa browser/thiết bị.

## Status activity detail căn end right — 17/12/2026

- User chốt status ở end right: ActivityDetailDialog dùng lại headerActions thay titleAdornment để chip sát mép phải header. Dùng slot base sẵn có thay margin/absolute; giữ status/tone, Liquid và lưới/cỡ chữ/khoảng cách đã cân. Yêu cầu mới này thay vị trí chip cạnh title trước đó. Scoped ESLint/TypeScript/diff check đạt; không thêm test layout nhỏ, chưa browser/thiết bị.

## Selected dropdown chung theo ảnh Người trả — 17/12/2026

- User yêu cầu mọi dropdown dùng selected nhẹ như ảnh: nền primary10% trên paper, chữ text.primary, tick xanh bên phải; không nền selected xanh đặc/gradient. dropdownSelectedSurface giờ độc lập với selectedSurface của tabs/buttons. Theme MuiMenuItem và MuiAutocomplete vốn dùng helper nên nhận cùng style; selectedSurface(theme,'dropdown') chuyển tiếp tới helper mới để đồng bộ caller cũ. Compact finance dropdown tái sử dụng helper thay bản local trùng lặp. Hover/active giữ nền chọn nhẹ, có forced-colors và disabled theo palette.
- AppSelect mặc định showSelectedCheck=true cho form single-select (filter/compact/searchable/sheet đã có tick); multiselect vẫn checkbox. Giữ icon/avatar, selected values, callbacks, positioning, size/radius và cách mở từng select. Style nhẹ giúp đọc lựa chọn giống mẫu, độ nhấn ít hơn navigation; vẫn phân biệt bằng nền+tick, không đổi selected của tabs/buttons/cards.
- Scoped ESLint/TypeScript/diff check và 5tests select-menu/dialog-surface đạt. Không thêm tests cho style nhỏ; chưa browser/smoke/thiết bị theo phạm vi hiện hành.

## Dropdown danh mục/trạng thái trong chỉnh sửa hoạt động — 17/12/2026

- User yêu cầu hai ô Danh mục/Trạng thái của EditActivityForm mở dropdown thay sheet. Cả hai AppSelect đặt mobilePresentation=dropdown, dùng useSelectMenu neo vào ô chọn, chọn hướng mở và giới hạn cuộn sẵn có. Giảm chuyển ngữ cảnh khi chỉnh nhanh; menu có thể cần cuộn khi thiếu chỗ. Giữ options/icons/values/busy/onChange và bố cục cùng hàng, không đổi select mặc định toàn app.
- Scoped ESLint/TypeScript/diff check đạt. Thay đổi hai props presentation không thêm tests; chưa browser/smoke/thiết bị theo phạm vi hiện hành.

## Ô tiền chỉnh sửa hoạt động giống Thêm chi tiêu — 17/12/2026

- User yêu cầu input tiền trong EditActivityForm giống AddExpenseForm. Cả hai đã dùng AppNumberInput emphasis=primary; Edit nay thêm size=small (minHeight44, chữ24px mobile/28px desktop, tự giảm cho số dài), gap4px/label13px weight500 khớp finance form. Giữ Liquid/currency suffix, formatter/parser/cursor, giá trị/validation/payload và không biến estimatedCost thành required như amount của expense.
- Tái sử dụng biến thể nhỏ có sẵn thay viết input mới hoặc áp toàn bộ financeFormSx lên form hoạt động; ô gọn hơn nhưng vẫn đủ44px chạm. Scoped ESLint/TypeScript/diff check đạt; không thêm test cho style nhỏ, chưa browser/smoke/thiết bị theo phạm vi hiện hành.

## Cân lại chi tiết hoạt động theo ảnh — 17/12/2026

- User phản hồi chưa cân đối: time/location dùng cột120px nhưng estimated/actual chia đều nên lệch trục; status sát mép phải tách khỏi title, gap20px giữa tên/chip làm nội dung rời rạc. ActivityDetailDialog dùng cùng lưới hai cột minmax(0,1fr)/gap16 cho cả hai hàng; nếu chỉ có time hoặc location thì span cả hàng. Tên16px/lineHeight1.5 và danh mục gom spacing8, các nhóm spacing16. Tiền vẫn wrap đủ, địa điểm một dòng có title đầy đủ, ghi chú giữ nguyên.
- AppDialog/AppBackHeader thêm titleAdornment dùng chung cho badge cạnh title với gap8, minWidth0 cho title/flexShrink0 cho badge. ActivityDetail dùng slot này thay headerActions để status ở ngay cạnh “Chi tiết hoạt động”; không tự dựng lại header hay đổi chuẩn font/header của base. Đổi lại địa điểm có nửa chiều rộng thay cột phải rộng cũ; giữ ellipsis theo yêu cầu một hàng. Liquid, footer, close/edit và status/tone thực tế giữ nguyên.
- Scoped ESLint/TypeScript/diff check và 2tests surface đạt; không thêm tests cho layout tĩnh. Chưa browser/smoke/thiết bị theo phạm vi hiện hành.

## Activity detail: trạng thái ở header và hai cột chi phí — 17/12/2026

- User yêu cầu Đã chi cùng hàng Chi phí dự kiến; status Dự kiến ngang tiêu đề header. ActivityDetailDialog chuyển AppStatusChip vào headerActions dùng slot chung (áp dụng đúng status/tone thực tế, không hardcode Dự kiến), bỏ chip status trong body; danh mục giữ riêng. Hai khoản tiền chia đều một hàng flex1/minWidth0/gap16, số tiền dài vẫn wrap đầy đủ. Giữ Liquid, thời gian/địa điểm và chỉnh sửa hiện có.
- Dùng headerActions thay tự dựng header giúp giữ cỡ title/header gọn tại base; hai cột tiết kiệm chiều cao nhưng có ít chỗ hơn cho tiền dài, nên giữ wrap thay cắt số. Scoped ESLint/TypeScript/diff check đạt; không thêm test layout tĩnh, chưa browser/smoke/thiết bị theo phạm vi hiện hành.

## Thu gọn phần đầu sheet tại base — 17/12/2026

- User gửi ảnh Add expense, yêu cầu giảm height/gap đầu sheet và sửa tại base. AppDialog chỉ khi isSheet đặt --app-dialog-header-height36px (thay56), bỏ py header và giảm padding giữa title/content16→8px. Áp dụng đồng bộ sheet thường/finance/Liquid; không đổi font/title, phần body còn lại, desktop dialog/fullscreen hay material.
- Giữ AppSheetHandle44px để thao tác kéo/chạm vẫn đủ rộng. Giảm header/gap thay thu nhỏ vùng kéo; tiết kiệm khoảng28px trước nội dung với header chuẩn, title có actions/description vẫn tự giãn theo nội dung. Không thêm override riêng từng feature.
- Scoped ESLint/TypeScript/diff check và 2tests surface Liquid/default đạt. Không thêm test cho spacing nhỏ; chưa browser/smoke/thiết bị theo phạm vi hiện hành.

## Sửa Liquid thật ở activity detail, edit thành sheet và gom cặp trường — 17/12/2026

- User phản hồi activity detail vẫn phẳng dù đã surface=liquid, gửi màn edit fullscreen, rồi yêu cầu danh mục/trạng thái cùng hàng và thời gian/địa điểm cùng hàng. Nguyên nhân code: AppDialog sheet vẫn áp nền paper/backdropFilter none, header paper, có thể thêm finance override, đè chất liệu. Chỉ surface=liquid bỏ các solid overrides này, dùng glassSurface overlay82%/blur18px và đồng bộ --lg-panel-fill/--lg-glass-blur cho engine; header/content/footer trong suốt. Finance/default sheet giữ material cũ; reduced-transparency/contrast/forced-colors vẫn có nền đặc. Sửa tại base thay style riêng từng feature để tránh opt-in chỉ có marker mà thiếu chất liệu.
- EditActivityDialog chuyển screen→sheet, headerNavigation=close/surface=liquid; giữ protectChanges, pending/upload close guard, form submit/cancel/save. EditActivityForm ghép category/status một hàng cả mobile, time/location một hàng flex1/minWidth0; tiền và ghi chú vẫn full width. ActivityDetailDialog cũng giữ category/status cùng hàng; time/location cùng hàng, text một dòng ellipsis/title đầy đủ, không cắt ghi chú hay tên hoạt động. Tradeoff: trường địa điểm hẹp hơn nên phải cuộn nội dung nhập/xem full title; giữ font/control chung thay thu nhỏ chữ.
- Scoped ESLint/TypeScript/diff check và 8tests qua (2regression Liquid/solid +6gesture). Chưa browser/smoke/thiết bị theo phạm vi hiện hành; không khẳng định mức khúc xạ/ảnh thực tế chỉ từ kiểm tra code.

## Thứ tự nút chi tiết chi tiêu và Liquid chi tiết hoạt động — 17/12/2026

- User yêu cầu Chỉnh sửa ở trên/Xóa ở dưới: footer ExpenseDetailDialog dùng Stack dọc full width, Chỉnh sửa primary trước, Xóa danger sau. Giữ actions slot ngoài body cuộn, gap base, minHeight44, loading/disabled/quyền/callbacks. Xếp dọc giúp thứ tự nhất quán trên màn hẹp, đổi lại footer cao hơn hàng ngang; không dùng column-reverse hoặc CSS đổi thứ tự khác DOM.
- ActivityDetailDialog opt-in mobilePresentation=sheet/surface=liquid để nhận cùng engine/material khi mở cả ngoài /plan; giữ nguyên header/body/ảnh/nhãn/số liệu/nút sửa và kéo đóng từ AppDialog. Không thêm CSS/material riêng. Component dùng const arrow/default export theo chuẩn repo.
- Scoped ESLint/TypeScript/diff check đạt. Thay đổi presentation nhỏ không thêm tests; chưa chạy browser/smoke/thiết bị theo phạm vi hiện hành.

## Header chi tiết chi tiêu và hai nút cuối sheet — 17/12/2026

- User yêu cầu sheet không có Back, header cùng size với sheet khác, rồi chuyển hai icon hành động xuống bottom thành hai nút. ExpenseDetailDialog dùng headerNavigation=close như Add/Edit/SetBudget: mobile sheet chỉ có tiêu đề17px (desktop18px) và thanh nắm, không AppBackHeader15px/nút Back. Giữ Liquid.
- Thay headerActions bằng actions của AppDialog để footer luôn ngoài vùng body cuộn: Xóa khoản chi (AppButton danger) và Chỉnh sửa (primary), có icon+nhãn VI/EN, minHeight44/wrapLabel. Dùng footer/base button chung thay tự fixed bottom để giữ safe-area và cách bố trí đồng bộ. Giữ readOnly/callback visibility, khóa cả hai khi isDeleting, loading trên Xóa; Xóa vẫn mở xác nhận hiện có, Chỉnh sửa đóng detail rồi mở form.
- Scoped ESLint/TypeScript/diff check đạt. Không thêm test cho thay đổi UI nhỏ; chưa browser/smoke/thiết bị theo phạm vi hiện hành.

## Xem chi tiết chi tiêu dạng sheet Liquid — 17/12/2026

- User yêu cầu đổi xem chi tiết chi tiêu sang sheet và áp Liquid. ExpenseDetailDialog dùng AppDialog mobilePresentation=sheet/surface=liquid: mobile có thanh nắm kéo xuống đóng và body cuộn theo base; desktop giữ dialog sm, được opt-in Liquid ngoài /plan. Giữ title, số tiền, người trả/chia, ghi chú, hóa đơn, edit/delete/quyền và closeDisabled khi đang xóa.
- Bỏ paperSx nền finance riêng để không che chất liệu. FinanceStyleProvider thêm enabled mặc định true, chỉ detail đặt false để vô hiệu hóa context finance kế thừa: AppDialog/Card nhận Liquid chung, các hàng dense vẫn giữ bố cục. Chỉ đổi props mà giữ finance context sẽ còn nền đặc và Card không opt-in Liquid; cách chọn tái sử dụng toàn bộ engine/tokens/dark/fallback hiện có, không thêm CSS hay material riêng.
- Scoped ESLint/TypeScript/diff check và 6sheet-drag tests đạt. Không thêm tests cho thay đổi presentation/style nhỏ; chưa chạy browser/smoke/thiết bị theo phạm vi kiểm chứng hiện hành.

## Chi tiêu: loading đồng bộ và selected danh mục chuẩn project — 17/12/2026

- User gửi ảnh lần mở Chi tiêu hiện tổng “—”, card chart rỗng và count0 cùng spinner danh sách. ExpenseOverview dùng isStale để chặn ngay trước khi effects gửi request, đợi summary và expenses của trip hiện tại rồi hiển thị một lần qua AppLoadingState/page boundary sẵn có. loadedTripId giữ trạng thái đã sẵn sàng: refresh cùng trip giữ nội dung; đổi trang chỉ tải list, đổi trip chờ đủ hai response. Error/retry/no-trip giữ nguyên. useTripExpenses ẩn rows/pagination stale; ExpenseTable không hiện count khi loading. Cách này sửa trạng thái hiển thị, không giảm thời gian API hay thêm cache xuyên tab; skeleton là lựa chọn khác nhưng chưa cần thay loading chung toàn app.
- User yêu cầu rõ hơn trạng thái chọn danh mục, rồi sửa hướng: dùng selected chuẩn project và UI gọn vì card hai dòng cao76px bị tràn. Bản cuối dùng AppButton selected (selectedSurface/theme hiện có), không tự tô selected theo màu danh mục, không thêm check riêng. Legend grid hai cột minmax(0,1fr), mỗi card một hàng minHeight44/minWidth0, icon18 trong vùng20 + label co/ellipsis + số tiền compact12px. Label/icon/tiền selected kế thừa màu chữ của base. Giữ donut/amounts/currency, toggle click/Enter/Space, animation và aria-label đầy đủ; giữ cảnh báo over-budget cho mục chưa selected.
- Scoped ESLint/TypeScript/diff check và 9tests qua: 6loading/stale/error/trip/background,3chart/toggle/selected base. Chưa chạy browser/smoke/thiết bị theo phạm vi kiểm chứng hiện hành; chưa xác nhận ảnh thực tế/overflow bằng browser.

## Kéo sheet hai chiều ở Lịch trình và highlight toàn card — 17/12/2026

- User yêu cầu sheet kéo để đóng, danh sách dưới map thành sheet; sau đó làm rõ riêng Lịch trình kéo lên/xuống và bấm marker phải highlight CẢ CARD thay vì chỉ số. AppSheetHandle/use-sheet-drag dùng Pointer Events + capture trên thanh nắm 44px: các AppDialog mobile sheet kéo xuống qua requestClose hiện có, giữ closeDisabled/hideCloseButton và xác nhận draft. Kéo ngắn/cancel không đóng, chặn click phát sinh sau drag; bàn phím vẫn kích hoạt được.
- PlanMapWorkspace giữ sheet trong trang, không tạo modal che map: ba mức collapsed/normal/expanded. Kéo lên tăng một mức, kéo xuống giảm một mức; map co/giãn theo phần còn lại, desktop giữ chia cột. Bấm thanh nắm bật/tắt danh sách. Giữ DOM danh sách khi thu gọn để không mất dữ liệu/cuộn; chọn marker hoặc đổi ngày mở lại sheet đang thu gọn. Dùng AppSheetHandle và glassSurface có sẵn thay thêm thư viện gesture hay gắn drag vào vùng cuộn vì cần giữ reorder/card/forms hoạt động độc lập. Đổi lại thao tác kéo bắt đầu ở thanh nắm và chuyển theo mức khi thả, không phải kéo toàn nội dung.
- PlanMapPanel phát ID hoạt động lên PlanOverview; sequence tăng cả khi bấm lại cùng marker. useTimelineMapHighlight cuộn đúng region lịch trình tới ID, animate toàn card bằng viền primary và scale nhẹ 1.012 rồi trả về; không sửa số thứ tự hay chọn nhầm theo index khi geocode thiếu điểm. Reduced motion bỏ scale/smooth scroll; cleanup hủy frame/animation cũ. Card detail, reorder, permissions, pagination/API và map directions links giữ nguyên.
- Scoped ESLint/TypeScript, diff check và 12 tests (6gesture,4highlight,2map links) đạt. Chưa chạy browser/smoke/thiết bị theo phạm vi kiểm chứng hiện hành; không khẳng định cảm giác kéo/ảnh thực tế.

## Liquid cho checklist và dropdown phân loại — 17/12/2026

- User yêu cầu áp Liquid cho danh sách Chuẩn bị chuyến đi trong ảnh, thêm icon cho các lựa chọn phân loại và mở dropdown thay sheet. ChecklistDialog chọn surface=liquid rõ ràng ở cả desktop/mobile; giữ sheet chứa toàn bộ checklist và bố cục hiện có. Chỉ AppSelect của AddChecklistForm dùng mobilePresentation=dropdown, showSelectedCheck; sáu loại có icon tương ứng, giữ nguyên values/i18n/payload và trạng thái loading.
- Tái sử dụng AppSelect/useSelectMenu để neo menu và chọn hướng mở theo visual viewport. So với sheet, dropdown giảm bước chuyển ngữ cảnh nhưng phải cuộn khi ít chỗ. Không đổi mặc định select toàn app. Các dòng checklist và empty state dùng chất liệu tĩnh nhẹ theo token Liquid hiện có, giữ completed/hover, dark và reduced-transparency/forced-colors; không tạo khúc xạ riêng từng dòng vì dễ nhiễu nội dung.
- Scoped ESLint, TypeScript, git diff --check và 3 select-menu tests đạt. Không chạy browser/smoke theo phạm vi kiểm chứng hiện hành; chưa xác nhận ảnh/thiết bị thực tế.

## Thử bóng nổi ở chuông, time capsule và card hoạt động — 15/12/2026

- User gửi ảnh nút kính nổi, yêu cầu thử chuông, sau đó mở rộng time select và card hoạt động. Giữ geometry/font/glyph/callback: bell44px, time capsule24px trong hit target44px. NotificationBell thêm data-liquid-surface=notification; AppTimelineRow thêm static marker cho đúng card. Chuông và capsule dùng lens1.08/dispersion/stretch cùng bóng nâng+bóng inset+viền sáng rõ; card chỉ gradient/fill/shadows tĩnh, KHÔNG refraction toàn card. Distance connector vẫn không nền/viền.
- MaterialBinding dùng ref riêng cho bề mặt capsule và native button để press spring đi theo44px hit target, không thay onClick/AppTimePicker. Đổi tên dock preset thành raised, thêm time capsule vào discovery; giữ motion/quality/offscreen theo thư viện. CSS chỉ paint; có dark/reduced-transparency/forced-colors.
- Scoped ESLint/TypeScript/build đạt. Chrome fixture: bell lens44×44, time lens96×24,0card refraction; bấm chuông mở inbox/đóng và bấm capsule mở picker/đóng đều qua.48phần tử giữ bounding rectangles/font/padding/gap/radius khi bật/tắt kính ở390/430/1280;0page errors/overflow, tải25card, footerfloating và24map links giữ nguyên. Script ngoài repo /tmp/vivu-liquid-browser/raised-materials.mjs, screenshot original-390.png.

## Chỉ đường gọn, không nền/viền — 15/12/2026

- User yêu cầu phần distance/duration không có background/border và đổi icon direct sang kiểu map directions. ActivityDistanceConnector thay OpenInNewRounded bằng DirectionsRounded, giữ15px; bỏ fill/shadow/inset border của connector trong toàn bộ Liquid Glass CSS (cảdark/fallback), component để transparent/border0/shadow none; hover chỉ đổi màu chữ/icon. Giữ bố cục, số liệu, rail,44px hit target, URL Google Maps, target/rel và keyboard focus outline.
-2test map links đạt, scoped ESLint/TypeScript và diff check đạt. Không thêm test cho thay đổi icon/style tĩnh.

## Đồng bộ màu selected tab workspace và tab ngày — 15/12/2026

- User chỉ ra tab Lịch trình sáng hơn tab ngày. Nguyên nhân: route tab transparent khúc xạ/saturate màu xanh từ indicator phía sau; tab ngày tự vẽ nền đặc nên không bị tăng sáng lần nữa. Chuyển selected data-segment (aria-current/aria-pressed) sang tự vẽ cùng fill/gradient/shadow với selected day tab; dùng chung --app-liquid-selected-fill/gradient. Indicator giữ nguyên DOM/hình học/transition, bỏ shadow chồng. Không đổi palette, layout, sizes, events, map hoặc bottom.
- Chỉ đổi liquid-glass-materials.css. Production build/TypeScript đạt. Chrome kiểm tra computed fill/gradient/text/shadow bằng nhau giữa2loại tab, cả hover và đổi ngày; screenshot thấy xanh trầm đồng bộ.390/430/1280 không tràn,0page errors; footer vẫn floating và card cuối không bị che. Test fixture ngoài repo tại /tmp/vivu-liquid-browser/selected-colors.mjs.

## Màu xanh trầm và bottom nổi trực tiếp trên nội dung — 15/12/2026

- User yêu cầu bỏ mảng nền phía sau bottom và hạ độ sáng xanh theo ảnh mới. Theme light hiện hành main#1047B9/light#1A5AD2/dark#0A3596; dark main/light giữ trước, dark shade đồng bộ#1047B9. Đồng bộ token/gradient/shadow Liquid Glass với palette mới, giữ logo glyph/component/font/size.
- Phân tích Chrome: outer dock vốn transparent; mảng nền là khoảng pb cố định84px của AppTabSection nằm ngoài vùng cuộn. Chỉ /plan mobile chuyển phần chừa này vào pb cuối vùng cuộn PlanOverview; desktop gutter cũ giữ nguyên. Thanh56px/nút56px/vị trí/lề không đổi; nội dung cuộn phía sau bottom, item cuối vẫn có khoảng hở khi cuộn hết.
- Scoped ESLint/TypeScript/build đạt. Chrome390/430/1280 không tràn/không page errors, hình học control không đổi khi bật/tắt kính; fixture tải đủ25card, vùng cuộn chạm844px, dock bắt đầu776px và card cuối kết thúc759.34px khi cuộn hết;24linkMaps vẫn nguyên bản. Chỉ test harness dùng fixture, runtime vẫn API thật.

## Bottom nổi rõ hơn theo ảnh — 15/12/2026

- User phản hồi bottom chưa có độ nổi Liquid Glass. Chỉ sửa chất liệu bottom dock/FAB: lens engine zoom1.08/dispersion1/stretch1, nền dock trong20%, viền bắt sáng, bóng nâng nhiều lớp và ánh xanh/lá nhẹ; FAB thêm highlight mặt cầu/viền sáng/bóng xanh. Giữ nguyên DOM, kích thước56px, vị trí, khoảng cách, icon, label selected, href và callbacks; không thay bằng GlassNav hoặc dựng lại layout. Có màu dark và reduced-transparency fallback.
- Scoped lint/TypeScript/build đạt; Chrome fixture390/430/1280 kiểm tra38phần tử giữ nguyên bounding rectangles/font/padding/gap/radius, không tràn,0page errors và9map links nguyên bản. Chỉ2file runtime đổi: LiquidGlassMaterials.tsx và liquid-glass-materials.css. Screenshot tạm /tmp/vivu-liquid-browser/original-390.png.

## Liquid Glass chỉ đổi chất liệu, giữ nguyên component/layout — 15/12/2026, chỉ dẫn hiện hành

- User làm rõ: chỉ đổi STYLE sang Liquid Glass theo tài liệu, KHÔNG dựng lại màn, đổi layout/size/font/logo/component hay thay dữ liệu bằng mock. Đợt mock /plan vừa thử đã gỡ hoàn toàn: page.tsx trở lại TemplatePlanEntry nguyên bản, khôi phục AppShell/account/policy/trip/notification/workspace frame và mọi nghiệp vụ/API/URL parameters. Logo dùng lại AppBrand/AppWordmark gốc.
- Dùng @zakisheriff/liquid-glass4.0.3 thật, import styles.css đúng1lần ở app/layout.tsx. LiquidGlassMaterials chỉ bật trong frame /plan; binding useRefraction/usePress lên DOM MUI hiện có, không tạo wrapper hay thay event/href. Header buttons/trip switcher/section tabs/day tabs/header actions/dock/FAB/map zoom dùng engine. Card/connector nền tĩnh, không refraction từng card. Observer theo dõi controls mount/disabled/className, gom vào một rAF; cleanup khi rời /plan. Motion/quality theo thư viện, giữ chế độ sáng/tối hiện tại.
- Các file component chỉ thêm data attributes để chọn bề mặt; liquid-glass-materials.css chỉ có paint/material, không sửa width/height/padding/gap/font/radius/layout. PlanMapWorkspace, ActivityTimelineCard, rail, thumbnails, time picker, drag-drop và bottom nav layout nguyên bản. ActivityDistanceConnector vẫn anchor Google Maps directions target=_blank, KHÔNG mở sheet chỉnh thông tin;2test regression cho URL và địa điểm trống.
- User tiếp tục yêu cầu màu selected/logo/etc theo nút mẫu, cho phép đổi theme: primary light main#0B4FD6/light#1A63F0/dark#0A3FB8; dark main#80B4FF/light#B2D2FF/dark#0B4FD6. Shared selected/primary/text/wordmark/markers tự nhận màu theme; không đổi glyph logo hoặc màu danh mục nghiệp vụ. Tương phản solid primary/contrastText: light6.77:1,dark8.41:1.
-21tests (19cũ+2map links), scoped ESLint và production build/TypeScript đạt. Yêu cầu checklist Chrome trong attachment đã cho phép browser cho lượt này: Chrome146, fixture API chỉ trong test harness ngoài repo, provider map bị intercept;38phần tử có cùng bounding rectangles/font/padding/gap/radius khi bật/tắt vật liệu ở390/430/1280px, không tràn ngang;14bề mặt engine,0card refraction,9map href hợp lệ,0page errors. Không xác nhận60fps/thiết bị thật/map provider production. Bằng chứng tạm /tmp/vivu-liquid-browser/layout-results.json và original-*.png. Không chạy mock layout cũ nữa.
- Các mục Liquid Glass/mock/revert bên dưới là lịch sử; chỉ dẫn mới nhất này được ưu tiên. Mọi thay đổi tính năng trước đợt thử vẫn giữ.

## Tạm revert toàn bộ đợt Liquid Glass — 15/12/2026, trạng thái hiện hành

- User yêu cầu tạm revert TOÀN BỘ thay đổi Liquid Glass. Đã khôi phục giao diện ngay trước đợt thử, gồm primary navy/cyan và dark palette cũ, header/trip switcher, tabs, dock, nút+, card/nền/map. Các mục Liquid Glass bên dưới chỉ là lịch sử, KHÔNG phải chỉ dẫn đang áp dụng; chưa tự bật lại nếu user chưa yêu cầu.
- Khôi phục17file chỉ sửa trong đợt thử;4file có thay đổi chức năng cũ được gỡ chọn lọc: AppTopBar vẫn ẩn trip ở Cá nhân, AppShell giữ vùng cuộn riêng workspace, control-density giữ compactSearchFieldSx, PlanHeader giữ cỡ16/18đã chọn trước đó. Giữ sidebar/icon/animation, chart animation, count, pagination, dropdown, checklist password, tìm kiếm mẫu và mọi thay đổi trước Liquid Glass.
- Xóa3helper chỉ dành đợt thử (liquid-glass/mobile-dock/plan-illustration), test liquid-navigation và docs/liquid-glass-preview.vi.md. Không còn import/call/reference runtime tới các file này; không đổi dependency/backend/API/DB. Bản snapshot trước revert lưu ngoài project tại /tmp/vivu-liquid-glass-revert.45elkkw_ để có thể tham khảo/khôi phục khi được yêu cầu.
-19tests giữ lại qua; scoped ESLint/TypeScript/production build. Không browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Liquid Glass toàn màn Lịch trình, giữ layout cũ — 15/12/2026, chỉ dẫn mới nhất

- User yêu cầu thử100%chất liệu ảnh, sau đó cho phép đổi màu selected/theme và cung cấp Apple Materials, rồi chốt GIỮ layout cũ của header/body/navigation. Chỉ làm màu/chất liệu/viền/bóng/độ bo; không đổi font, cỡ chữ, kích thước, padding/gap, thứ tự, chiều cao map hoặc vùng cuộn. Các chỉnh bố cục mới dự kiến trong lượt này đã bỏ trước khi hoàn tất; không revert các yêu cầu từ lượt trước.
- Theme primary light đổi main#0757D9/light#398CFF/dark#0341AC, dark mode main#80B4FF/light#B2D2FF/dark#0757D9. User cho phép theme để selected/marker/CTA/tiền primary đồng bộ royal blue theo ảnh. Tương phản màu primary đặc/contrastText đo bằng palette thật: light6.22:1,dark8.41:1 (không phải đo toàn bộ ảnh/gradient thực tế).
- Đọc Apple HIG Materials và Adopting Liquid Glass (bản Markdown chính thức). Controls/navigation dùng lớp kính chức năng; card nội dung dùng regular material92%paper/frost nhẹ để đọc rõ, không áp kính trong dày đặc lên mọi nội dung. Chi tiết/citation tại docs/liquid-glass-preview.vi.md.
- planIllustrationCanvas chỉ bật trên canvas /plan trong AppShell: nền xanh sữa nhiều lớp, card/connector frosted sáng, time pill/header action buttons/zoom controls kính và marker/order badge xanh nổi. Dùng data attributes trên base components để scope đúng các phần, không đổi hình học hoặc callback. Map chỉ bo panel; giữ clamp120px/22dvh/190px, fit inset24 và fade/desktop split hiện có. Các trang/form/sheet khác không nhận body-material override, chỉ primary theme mới.
-13tests chọn lọc (liquid-navigation7/sidebar4/chart2), scoped lint/TypeScript/production build đạt. Audit style object xác nhận không có layout/spacing/font overrides. Không browser/smoke/thiết bị thật theo phạm vi hiện hành; không khẳng định khớp pixel100% hoặc là native Apple Liquid Glass.

## Ưu tiên ảnh minh họa hơn bố cục repo — 15/12/2026, yêu cầu mới nhất

- User gửi lại ảnh app và ảnh minh họa, yêu cầu ưu tiên ảnh minh họa. Phạm vi vẫn4phần đã thống nhất (header/tab ngày/thanh tab/bottom), chưa tự mở sang card/form/map/nền toàn trang.
- Bottom dock đổi về icon-only theo ảnh,4mục bằng nhau/icon28px, không nhãn nhìn thấy và bỏ lớp chọn lớn riêng. Giữ tooltip/aria-label/aria-current, native links và highlight Chuyến đi ở workspace. MOBILE_DOCK_HEIGHT56 dùng chung shell, cùng cao nút+56; lề ngoài16px/gap12px. Chất kính unified capsule/viền bắt sáng/blur18 được giữ, không quay về thanh68px có nhãn của mẫu GlassNav.
- Workspace tabs dùng radius pill thay control, minHeight40/chữ12.5. Tab ngày radius panel/chữ14 giữ44px hit. Header trip liquid cao56khi có metadata, tên16/metadata13; default TripSwitcher nơi khác giữ cũ. Mặt chọn xanh đậm, ánh primary.light tập trung mép thay cyan phủ nửa nút; highlight/inset shadow rõ hơn, palette/token dùng hiện có.
-7tests liquid-navigation cập nhật kiểm tra icon-only vẫn đủ nhãn truy cập và route/action/guest; scoped lint/TypeScript/production build đạt. Không browser/smoke/thiết bị thật theo phạm vi hiện hành, chưa xác nhận khớp pixel với ảnh.

## Bottom Navigation theo bố cục GlassNav — 15/12/2026, đính chính sau ảnh

- User phản hồi bản thử vẫn là thanh nền mờ/icons-only, chưa bám GlassNav. AppBottomNavigation được dựng lại4mục flex bằng nhau, icon23px trên nhãn10.5–11px luôn hiện, dock68px/padding4px/capsule. Bỏ flex giãn mục active và cơ chế ẩn nhãn. Lớp chọn riêng trượt320ms sau các links, pointer-events:none và reduced-motion tắt transition; giữ native Next links, tooltip/aria/focus và callbacks.
- base/theme/mobile-dock.ts tách chất liệu riêng: fill42% khi hỗ trợ (dark38%), blur12/saturate180, viền sáng và inset/outer shadows rõ hơn. Không đổi helper glass ở header/tabs. Vẫn là bản MUI CSS theo hình dáng GlassNav/LensTrack, không nhập engine SVG refraction.
- isMobileNavigationActive thêm quyền sở hữu workspace cho mục Chuyến đi tại /plan,/expenses,/settlement,/notes; trước đó không mục nào active ở các route này. aria-current=location cho nhóm, page cho route trực tiếp. Desktop navigation giữ isAppNavigationActive hiện có.
- AppShell lấy MOBILE_DOCK_HEIGHT68 để tăng bottom clearance, giữ safe area/nút thêm/page-owned portal. Guest3public routes/không thêm; desktop vẫn ẩn dock.7tests liquid-navigation đạt gồm all labels/workspace active/route callback/action slot/guest và các test đợt trước; scoped lint/TypeScript/production build. Chưa browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Liquid Glass: chỉ duyệt header/tabs/dock trước — 15/12/2026, yêu cầu mới nhất

- User đưa ảnh và repo zakisheriff/Liquid-Glass để tham khảo, sau đó thu phạm vi: Header, tab ngày Lịch trình, thanh tab và bottom navigation trước để kiểm tra. Chưa được mở rộng sang card/timeline/form/sheet/sidebar hoặc nền toàn trang. Quyết định mới nhất này giới hạn yêu cầu Liquid Glass toàn project ban đầu.
- Đọc repo commit3d6fd4e (base material/GlassCard/useGlassEffect/quality), triển khai MUI CSS riêng qua base/theme/liquid-glass.ts, không cài package/engine khúc xạ. Bản thử có fill trong/blur/viền bắt sáng/inset shadow và selected primary gradient; không khẳng định có SVG refraction giống demo. Chi tiết và tradeoff: docs/liquid-glass-preview.vi.md.
- Header dùng icon glass tròn, nền wash chỉ trong header, TripSwitcher surface=liquid từ AppTripWorkspaceHeader. AppSegmentedControl/AppRouteTabs thêm surface=liquid opt-in; chỉ workspace bật, không đổi form segments. PlanDayTabs dùng helper chọn/chưa chọn. BottomNavigation/docked action kính, CreateTripButton thêm liquid opt-in riêng mobile dock, desktop default giữ cũ.
- Giữ compact sizes/font/palette/radius tokens, routes/tripId/active/keyboard/callbacks, profile ẩn trip, safe area và dock portal. Fallback paper khi thiếu backdrop-filter; reduced transparency/contrast/forced colors tắt hiệu ứng; không thêm chuyển động liên tục hoặc animate blur.
-4tests liquid-navigation, scoped ESLint/TypeScript/production build đạt. Không browser/smoke/thiết bị thật; người dùng duyệt thị giác trước khi mở rộng. Các thay đổi cũ của session vẫn giữ.

## Count gọn, icon trip đồng nhất và animation — 15/12/2026

- AppSectionHeader bỏ nền/padding/bo badge số lượng, border0; số12px nằm inline-flex/line-height1.4 cạnh title ở tất cả màn dùng component (Chi tiêu, Chia tiền, v.v.). Không sửa count, filter hoặc badge thông báo/nhãn khác. Chọn dạng số gọn thay tăng chiều cao header để tránh nền cấn đường phân cách.
- AppDesktopSidebar đổi icon LandscapeOutlined → LuggageOutlined giống AppTripSwitcher/header. Disclosure dùng MUI Collapse200ms, inert ngay khi đóng và unmount sau khi kết thúc; chevron xuống xoay180deg bằng interactionTransition. useMediaQuery prefers-reduced-motion cho timeout0, chevron CSS tắt transition; giữ aria-controls/expanded, tripId/routes và tự mở group khi chọn trip khác.
- CategorySpendingChart thêm keyframes vẽ stroke-dasharray600ms, dùng số liệu thật và không thay góc/offset/độ lớn. Key riêng vùng donut theo category/spent/limit để load/thay dữ liệu vẽ lại, không remount toàn component nên giữ lựa chọn danh mục. Click legend không đổi key/không vẽ lại; reduced-motion animation:none. Áp dụng cùng component mobile/desktop. Không count-up tiền hoặc delay tương tác.
-6tests qua:4sidebar (thu/mở, route/id/active, đổi trip/no-trip, reduced-motion) và2chart (refresh giữ selection/amounts, keyboard Enter/Space toggle tổng). Scoped ESLint/TypeScript/production build; không browser/smoke/thiết bị thật theo phạm vi hiện hành nên chưa xác minh thị giác/độ mượt trực tiếp.

## Nhóm chuyến đi sidebar desktop theo ảnh — 15/12/2026

- AppDesktopSidebar thay tên+ngày thành nút disclosure44px: icon LandscapeOutlined, tên chuyến đậm14px/truncate+title và chevron lên/xuống. Mặc định mở, bấm thu/mở4mục; aria-expanded/controls gắn group hidden/display:none khi đóng. Chọn trip id khác tự mở group; không có trip giữ main navigation. Bỏ ngày riêng trong nhóm theo bố cục ảnh, thông tin chuyến vẫn có ở header.
- AppNavigationLink thêm nested opt-in, dùng cho4workspace links desktop: indent28px, radius small và selected xanh nhạt qua tonalSurface12 thay fill primary đặc. Hover/pressed dùng tonal18/22, keyboard/contrast/forced-color fallback từ selectedSurface giữ nguyên. Main navigation/mobile không bật nested nên giữ trước đó.
- Giữ metadata4route, labelsVI/EN, tripId encoded, active riêng từng route và navigation callbacks. Chọn group gọn thay card thông tin hoặc đổi toàn bộ sidebar; nội dung chỉ ẩn qua điều khiển chủ động, không bỏ chức năng.
-3tests desktop-sidebar qua: thu/mở đúng group,4routes/tripId/active và chọn trip khác/no-trip. Scoped ESLint/TypeScript/production build; chưa browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Icon danh mục Khác không trùng menu action — 15/12/2026

- CATEGORY_CONFIG.OTHER dùng CategoryRounded (nhóm hình tròn/vuông/tam giác) thay MoreHorizRounded ba chấm. Cấu hình chung áp dụng cho card/chip/picker danh mục hiện có; giữ màu xám, kích thước, nhãn OTHER và callbacks. Chọn icon danh mục trung tính để tránh nhầm với mở menu thao tác.
- Scoped ESLint/TypeScript; không thêm test style tĩnh, chưa browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Bỏ viền focus khi click chọn công khai mẫu — 15/12/2026

- TemplateCheckboxOption đổi outline wrapper từ :focus-within sang :has(.Mui-focusVisible). Trước đây click/touch checkbox cũng tạo khung viền kép trong ảnh; nay outline chỉ khi điều hướng bàn phím. Áp dụng cùng component cho includeNotes/tags/checklist, giữ selected fill/check/border nền và callback/disabled. Chọn sửa đúng điều kiện focus thay bỏ outline toàn bộ, giữ khả năng định vị bằng bàn phím.
- Scoped ESLint/TypeScript; không thêm test style tĩnh, chưa browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Mẫu của tôi: tìm kiếm ngang nút Đăng mẫu — 15/12/2026

- MyTemplates dùng chung toolbar cho bản embedded/standalone: search bên trái flex1/minWidth0 và nút Đăng mẫu bên phải, cùng36px. Search reuse compactSearchFieldSx/chữ13px/icon16px; button chữ12px/icon16px và pseudo±4 giữ44px hit target. Giữ link /plan, card layout và quyền gỡ mẫu; bản standalone giữ back header ở trên toolbar.
- useMyTemplates thêm search debounce300ms, enabled khi settled, query key và params chứa từ khóa. Đổi search reset page1; debounce/stale không lộ card cũ. Empty search có thông báo phù hợp VI/EN. Không filter/slice danh sách trên FE.
- Backend hiện hành vivu-be: GET /api/me/plan-templates nhận search optional mặc định rỗng, max200; PlanTemplateQueryService truyền stripped search vào criteria/repository có sẵn để tìm title/destination case-insensitive, giữ authorId và paging/status/sort. BFF proxy đã forward querystring nên không sửa. Không DB/migration/restart/deploy; cần chạy backend mới để search có hiệu lực.
-3FE tests my-templates-search kiểm tra params/key/page0based, debounce/stale, đổi search reset page và publish link.3JUnit PlanTemplateQuerySearchTest kiểm tra owner/search/pagination, owned card mapping và validation; Maven offline trong /tmp/vivu-template-search.S1sLZW (copy src/pom) tránh ghi target đang chạy. Scoped ESLint/TypeScript/production build; không browser/smoke/thiết bị thật, chưa DB integration.

## Dropdown Ngôn ngữ trong Cài đặt khớp ô chọn — 15/12/2026

- AppLanguageSelect ở mobilePresentation=dropdown dùng MUI Menu + useSelectMenu(matchTriggerWidth=true) giống filter vừa sửa, thay AppPopover rộng240px. Menu đo theo nút, giữ clamp viewport/vị trí mở, list padding4px, option chữ12px/cờ16px/check14px/padding ngang8px/hàng44px. Tiêu đề ngôn ngữ dài wrap thay tràn.
- Trigger aria-haspopup=menu; chọn locale vẫn đóng menu, busy ngăn tương tác, selected check/flag và callback lưu ngôn ngữ không đổi. Chế độ sheet/default popover ở nơi khác giữ trước đó. Chọn dùng positioning hook chung để tránh lặp cách đo kích thước; đánh đổi label dài có thể xuống dòng khi ô hẹp.
- Scoped lint/TypeScript/production build và3test hook select-menu đạt; không browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Option dropdown khớp kích thước ô lọc — 15/12/2026

- AppSelect variant filter/compact bỏ minWidth menu cố định150/120px; useSelectMenu matchTriggerWidth opt-in đo outer .MuiInputBase-root và đặt width/minWidth theo rect, giới hạn visualViewport trừ32px. Form select giữ auto-width cũ. Resize/visualViewport và vị trí mở trên/dưới tiếp tục qua hook chung.
- Hai variant dùng cùng compactMenuProps: menu radius control, list padding4px, option chữ12px/padding ngang8px/hàng tối thiểu44px. Tên option dài wrap trong chiều rộng popup, icon check không co. Giữ selected state, callback, onOpen/onClose, caller paper styles và multiple checkbox. Khắc phục chênh size trong ảnh tiền tệ/sắp xếp; đánh đổi option dài tăng chiều cao thay kéo rộng menu.
-3tests select-menu kiểm tra hook thực với mocks: width theo ô ngoài thay vùng chữ, clamp viewport, callback/style giữ nguyên và form select không bị ép width. Scoped ESLint/TypeScript/production build; chưa browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Dropdown bộ lọc/ngôn ngữ và tiêu chí mật khẩu — 15/12/2026

- Hai AppSelect tiền tệ/sắp xếp ở TripFilterBar dùng mobilePresentation=dropdown như form chi tiêu, không sửa default sheet toàn app. AppLanguageSelect thêm mobilePresentation opt-in; AppPreferences truyền languagePresentation, SettingsView đặt dropdown. Bộ chọn ngôn ngữ ở nơi khác giữ presentation cũ; danh sách locale, busy, callback lưu preference và refresh không đổi.
- PasswordDialog dùng AppPasswordRequirements từ base/ui ngay dưới ô mật khẩu mới, cả Đổi/Đặt mật khẩu. getPasswordCriteria trong base/utils/password là nguồn chung cho checklist và validate form: chữ hoa/thường Unicode, ký tự đặc biệt không phải chữ/số/whitespace, số0–9, tối thiểu8ký tự. Icon/text success khi đạt, neutral khi chưa đạt; xóa ký tự cập nhật ngược. Nhãn/trạng thái VI/EN, aria-describedby gắn checklist và helper lỗi.
- Form chặn gửi nếu thiếu tiêu chí; giữ current password khi đổi, xác nhận khớp, khác mật khẩu hiện tại,72byte, pending/double-submit và payload nguyên bản không trim. Phạm vi chỉ form setting/changing, không đổi policy đăng ký/quên mật khẩu/BFF/BE. Đây là cải tiến UI theo yêu cầu, không khẳng định server đã áp chính sách mới. Đánh đổi checklist chiếm thêm chiều cao nhưng tránh dồn lỗi đến lúc submit; không dùng strength bar thay5tiêu chí cụ thể.
-4tests password-settings qua với component PasswordForm thật và mocks: từng tiêu chí/thay đổi/xóa/Unicode/whitespace, chặn mật khẩu thiếu/72byte ở cả2flow, payload hợp lệ nguyên bản, current/different/confirmation.3tests phân trang vẫn qua. Scoped ESLint/TypeScript/production build; không browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Khám phá: search/filter gọn như danh sách chuyến đi — 15/12/2026

- Extract đúng style search36px/chữ13px/icon16px hiện có ở TripFilterBar thành compactSearchFieldSx trong base/theme/control-density, dùng lại ở TripFilterBar và hai ô ExploreMapSearch/PublishedTripPicker. Không đổi search mặc định toàn app hoặc payload/autocomplete/handlers.
- PublishedTripPicker bỏ compact=false, dùng compactFilterChipSx giống trip list: filter32px/chữ11.5–12px/icon16px, rail padding6px đủ vùng bấm44px. Các nút định vị từ38→36px, pseudo±4px giữ44px hit target, đồng bộ chiều cao search cả trên map desktop và bên dưới mobile.
- Chọn tái sử dụng mật độ trip list thay scale cả panel hoặc thu nhỏ itinerary cards: controls gọn hơn để map/card còn chỗ, labels nhỏ hơn nhưng không cắt chức năng. Không đổi card lịch trình, tabs, filter rules, API hoặc màu/bo góc.
- Scoped ESLint/TypeScript/production build; không thêm test style tĩnh và không browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Title trang Cá nhân thành Cài đặt — 15/12/2026

- profile.pageTitle đổi thành Cài đặt / Settings trong VI/EN. ProfileView giữ dùng bản dịch hiện có; chỉ sửa title trang theo yêu cầu, navigation và route không đổi. Kiểm tra JSON parse và giá trị bản dịch đạt.

## Cá nhân ẩn bộ chọn trip ở header — 15/12/2026

- AppTopBar không render hàng AppTripWorkspaceHeader và padding của nó khi isProfilePath(pathname): /profile cùng trang con, /settings, /saved-templates, /my-templates. Reuse helper phân nhóm Cá nhân hiện có để khớp navigation, không chỉ kiểm tra route chính. Header gọn hơn, bộ chọn chuyến vẫn có ở các màn chuyến đi. Chỉ điều kiện render UI, không đổi activeTrip hoặc quyền.
- Scoped ESLint/TypeScript; chưa browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Phân trang ẩn một trang và căn phải — 15/12/2026

- AppPagination mặc định chỉ render khi count>=2, căn phải cả nav và danh sách nút, width100% để hoạt động trong các Stack/grid/list hiện có. AppTablePagination cũng ẩn footer khi chỉ0–1trang, tránh dòng trống/viền; từ2trang giữ chọn page size, đổi size reset page0. Desktop selector bên trái và pager bên phải, mobile căn phải. TripGridPagination bỏ alignSelf:center riêng.
- Ai trả cho ai đã được backend settlementPage giới hạn3/trang (xác nhận source cả vivu-be và trip-budget/tripbudget-core); FE giữ pagination và items từ workspace, không slice hoặc tính trang lại ở client, không sửa backend/API. Hai mục vẫn chỉ1trang; từ4mục có2trang. Chọn sửa base để mọi nơi nhất quán thay chỉnh rải rác ở feature.
- tests/pagination.test.mjs kiểm tra component thực qua mocks UI: ẩn0/1trang, navigation nhiều trang, table chuyển1-based về0-based và đổi page size reset trang.3tests đạt; scoped ESLint/TypeScript/production build. Không browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Ai trả cho ai gọn trên mobile — 15/12/2026

- Theo ảnh mobile mới, bỏ hàng riêng chứa nút ghi nhận bên trái. SettlementListRow.inlineDetails (đổi tên từ inlineDetailsOnDesktop) đặt nút bên phải cùng hàng thông tin ở mọi viewport; chỉ gợi ý khoản trả bật opt-in. Desktop giữ bố cục đã chỉnh, lịch sử/thành viên giữ chế độ mặc định.
- Giữ44px vùng bấm, callback/quyền/pending, tên và tiền wrap/minWidth0. Ưu điểm giảm khoảng trống hàng phụ; đánh đổi tên dài có thể xuống dòng để dành chỗ cho số tiền và nút. Không rút gọn tiền hoặc dùng overflow hidden che tràn.
- Scoped ESLint/TypeScript; không browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Cân bố cục Chia tiền desktop — 15/12/2026

- SettlementOverview bỏ stretch chiều cao giữa hai cột; MemberBalancesTable bỏ flex:1 để card cao theo nội dung, không còn khoảng trắng bị ép bằng cả cụm Phần của bạn + Ai trả cho ai. Hai cột xl dùng flex-basis0 chia phần còn lại sau gap, không trừ gap bằng calc cố định. Giữ thứ tự mobile và bộ lọc/phân trang BE.
- Gợi ý khoản trả bật SettlementListRow.inlineDetailsOnDesktop: từ sm nút ghi nhận là sibling bên phải hàng thông tin, có vùng44px; mobile giữ nút bên dưới. Tên/số tiền còn minWidth0 và wrap, không cắt tiền hay đổi callback/quyền/pending.
- Các section gợi ý/thành viên/lịch sử dùng cùng padding16px từ sm. Card list con dùng p:{xs:0,sm:0} để ghi đè padding responsive mặc định AppCard, tránh lề lồng và nội dung bị đẩy sát mép. Không sửa AppCard toàn app. Đánh đổi: đáy hai cột theo dữ liệu, không ép bằng nhau hoặc thêm min-height trang trí.
- Scoped ESLint/TypeScript và production build; không browser/smoke/thiết bị thật theo phạm vi hiện hành, chưa xác minh trực quan ảnh sau sửa.

## Tổng ngân sách nhỏ hơn title — 15/12/2026

- Theo ảnh phản hồi, giảm riêng nhãn Tổng/số tiền 2px: 16/20 → 14/18px, cả nút chỉnh và bản chỉ xem. Giữ title 18/20px để phân cấp rõ, tránh giảm đồng thời cả hai khiến title quá nhỏ. Giữ vùng bấm 44px và callbacks. Scoped lint/TypeScript; chưa browser/thiết bị thật.

## Nhãn tổng ngân sách ở Chi tiêu — 15/12/2026

- Số tiền cạnh title Chi tiêu thêm nhãn “Tổng: {amount}” (EN “Total: {amount}”) qua expense.budgetTotal, cả bản có quyền sửa và chỉ xem. Giữ bấm mở form, không icon và formatter/fallback hiện có. Nhãn làm rõ ý nghĩa số tiền, chỉ dài thêm tiền tố; tái sử dụng cùng bản dịch thay hardcode hai nơi. Kiểm chứng scoped lint/TypeScript và JSON VI/EN; không browser/smoke.

## Giảm title trang và bỏ khung click chart — 15/12/2026

- PAGE_TITLE_SIZE giảm 20/22 → 18/20px (mobile/desktop), AppPageHeader tự kế thừa. Các h1 riêng của auth, chi tiết template, trip công khai, trang placeholder và pháp lý dùng cùng token. PlanHeader vốn gọn giảm 17/19 → 16/18px. Giữ font, weight, section title và chữ nội dung. Dùng token để đồng bộ thay vì CSS override toàn cục; đánh đổi là title ít nổi bật hơn nhưng vẫn giữ phân cấp qua size/weight.
- User làm rõ chỉ bỏ border ở chart, không bỏ border/focus các card toàn app. CategorySpendingChart bỏ outline mặc định trên segment SVG ở mọi trạng thái, tránh khung chữ nhật khi click/touch; keyboard focus-visible vẫn đổi stroke/opacity để nhận biết. Giữ selected legend border và toggle chuột/Enter/Space.
- Kiểm chứng scoped ESLint, TypeScript và production build; không browser/smoke/thiết bị thật theo phạm vi hiện hành.

## Chi tiêu gọn và tab cố định — 15/12/2026

- Tổng ngân sách nằm cùng hàng title Chi tiêu; chỉ hiển thị số tiền, không icon điều chỉnh theo phản hồi mới nhất. Người có canManage bấm số tiền mở SetBudgetDialog hiện có; người khác xem tĩnh. Chưa có hạn mức dùng metrics.noLimit; chưa có summary dùng dấu gạch, không cho sửa trong lúc tải/stale/pending. Giữ formatter, currency, mutation và quyền.
- Bỏ BudgetMetricsCards khỏi ExpenseOverview; giữ biểu đồ, legend tương tác, danh sách chi tiêu và cờ ẩn category budget details. Đánh đổi: không còn các metric còn lại/vượt ngân sách riêng của khối cũ. Không thay các component ngân sách ở Home.
- AppTabSection đặt navigation ngoài vùng cuộn body, shell khóa cuộn ngoài ở cả bốn route workspace. Expenses/settlement cuộn body riêng; plan/notes giữ vùng cuộn nội bộ và khoảng trống bottom navigation cũ. Cách này tránh nội dung chồng lên sticky trong suốt; phương án chỉ thêm nền cho sticky vẫn để cả trang cuộn nên không chọn.
- Pull-to-refresh nghe sự kiện ở main ổn định và tìm body hiện tại mỗi gesture, không kích hoạt khi body còn scrollTop hoặc bên trong scroll lồng. Kiểm tra hook cô lập đạt các ca body đã cuộn/ở đầu/remount/scroll lồng/cleanup. Scoped lint, TypeScript và production build; tiếp tục không browser/smoke/thiết bị thật.

## Tất cả sheet nền trắng — 14/12/2026, yêu cầu mới nhất

- User đổi yêu cầu nền sheet thành trắng ở tất cả nơi dùng. AppDialog áp nền background.paper sau paperSx, reset --app-finance-background về paper và để title/body/footer transparent. Light là trắng; dark/forced-colors vẫn theo theme. Quyết định này thay nền xanh trên mobile sheet đã chọn trước đó; dialog desktop giữ nền riêng.

## Form thêm chi tiêu bám ảnh mobile 01 — 14/12/2026, phản hồi tiếp theo

- User yêu cầu bố cục sát ảnh: số tiền và nội dung mỗi ô một hàng, ngày giờ/người trả cùng hàng cả mobile; màn quá hẹp tự wrap. Số tiền chuyển từ emphasis primary72px sang outlined44px/số22px, không đổi AppNumberInput dùng ở nơi khác.
- Giữ nền xanh đã chọn, dropdown payer, sheet close, hai rail danh mục/thành viên. Category chọn nền primary+check; segmented chọn primary/chữ trắng. ExpenseSplitMemberChip có avatar/tên/(Bạn)/check tròn ở phải, label44px và checkbox thật; bulk chọn/bỏ tất cả vẫn ở cuối rail. Summary hợp lệ nền success; lỗi không mang màu thành công.
- Ngày đóng trong form dùng DD/MM·HH:mm để vừa nửa hàng; AppDatePicker.dateFormat opt-in, mặc định vẫn đủ năm; sheet lịch, title của ô và payload giữ ngày/năm đầy đủ. Cancel là text dưới primary trên mobile. Edit giữ kiểu hiện có.
- Kiểm tra phạm vi này: lint/TypeScript/production build và9test hồi quy; không browser/smoke/thiết bị thật. Tài liệu docs/expense-home-ux.vi.md cập nhật theo bố cục cuối.

## Form thêm chi tiêu và Trang chủ theo ảnh 01–03 — 14/12/2026

- User đồng ý triển khai form mobile/desktop và Home theo ảnh 01–03; tiếp tục chỉnh nền xanh cũ, danh mục/người cùng chia một hàng cuộn ngang, input gọn, payer dropdown thay sheet, sheet có close thay back. Không triển khai thiết kế lại các màn 04–06.
- AddExpenseDialog sheet mobile/desktop dialog, bảo vệ draft/pending giữ nguyên; AddExpenseForm chia cặp trường từ sm, ưu tiên người trả khớp tài khoản sau tải thành viên, giữ lựa chọn thủ công; ghi chú/hóa đơn đóng mở giữ dữ liệu. Chip gọn opt-in nên Edit giữ layout hiện có. AppSelect.mobilePresentation mặc định sheet, form thêm dùng dropdown; AppDialog.headerNavigation close opt-in.
- User yêu cầu sửa lệch nền title/body ở tất cả sheet: AppDialog sheet dùng paper nền đặc, title/content/actions transparent chung canvas, kể cả nested picker Finance. Giữ palette, nền xanh expense và input mobile16px/vùng chạm44px. Không đổi nền dialog desktop/fullscreen toàn cục.
- Home thông tin chuyến gọn, shortcuts, phase notice; trước chuyến ưu tiên preparation thật, đang đi next activity/chỉ đường/thêm chi tiêu, kết thúc summary chia tiền và xem lại. Giữ budget/no-limit/error/retry và khám phá dưới cùng; không tạo checklist/số dư mẫu. Chuyến hủy/xóa không có lời nhắc chi tiêu/chia tiền; stale balance ẩn.
- Typecheck/lint phạm vi sửa/production build và8test hồi quy mới đạt. Full suite15/17,2test auth-refresh lỗi cũ (module/test auth không đổi). Không browser/smoke/thiết bị thật/deploy/BE/API/DB. Chi tiết phạm vi, đánh đổi, kiểm chứng: docs/expense-home-ux.vi.md.

## Cụm ngân sách Chi tiêu gọn và cân biểu đồ — 04/12/2026

- User phản hồi phần trái vẫn chưa hợp lý qua ảnh. BudgetMetricsCards desktop gom3metric từ metadata chung, cùng thứ tự icon/label → amount → helper, gap6px; bỏ minHeight80 và tỷ lệ ngân sách lặp sau số Đã chi. Tổng ngân sách vẫn có ở metric đầu, tỷ lệ sử dụng giữ ở helper Đã chi.
- Thanh progress mức dùng ngân sách nằm dưới cả3metric, cảnh báo nhóm vượt hạn mức hàng riêng dùng icon MUI và số nhóm thật. Cụm desktop căn giữa chiều dọc theo chart bằng flex, không ép chiều cao các metric. Parent ExpenseOverview dùng flex column thay grid3cột để một wrapper sở hữu bố cục; giữ chart nền trong và không line giữa.
- MobileBudgetSummaryCard giữ nguyên component/props; quyền và callback đặt ngân sách, no-limit/remaining/over-budget, currency formatter, error/retry giữ nguyên. Không BE/API/DB/deploy. Chạy lint/typecheck/build và UI regressions; không browser/smoke theo phạm vi hiện hành.

## Card trip và ngân sách giảm trống — 04/12/2026

- User phản hồi nút action/ngôi sao trên ảnh và ngân sách sau khi giãn chiều cao. Desktop TripCardItem bỏ ngôi sao chọn chuyến trùng CTA (đó là active selector, không phải favorite), giữ nhãn Đang chọn/viền active; menu Sửa/Xóa nằm cạnh Xem/Chọn ở footer. Giữ44px menu, stopPropagation, owner-only và callbacks. Mobile TripCompactCard giữ hiện có.
- ExpenseOverview bỏ nền action.hover và padding riêng của vùng chart, không khôi phục line giữa. Metrics/chart stretch, gap24px ởxl; cột Đã chi rộng hơn hai cột còn lại để ratio đọc được. BudgetMetricsCards cùng inset/nhãn/amount/helper region, bỏ space-between đẩy helper xa; helper và cảnh báo dài wrap thay cắt mất. Không đổi phép tính/số liệu.
- TripBudgetCard compact giữ section cân chiều cao với thẻ Home nhưng3metric cards theo nội dung: bỏ flex của hàng card và label, amount sát nhãn. Dưới metrics hiển thị mức dùng ngân sách và progress theo summary thật khi có hạn mức; loading/error/stale không hiện progress cũ. Giữ full-value tooltip, bản dịch, số âm/over-budget và tiền tệ.
- Kiểm chứng lint/typecheck,8test UI hồi quy và production build; không browser/smoke theo phạm vi hiện hành, chưa xác nhận thị giác trực tiếp. Không BE/API/DB/deploy.

## Cân đối section, Cá nhân dọc và Bộ sưu tập — 04/12/2026

- Yêu cầu tiếp theo thay bố cục Cá nhân hai cột: ProfileView đặt header/settings trong cột640px căn giữa, SettingsView xếp account/application/notifications/security/logout dọc ở mọi viewport. Giữ nguyên dialog và callbacks.
- Home summary hai cột bằng nhau từlg: banner+4shortcut trái, ngân sách nền paper bên phải giãn theo chiều cao hàng;3metric cards giãn trong section thay vì toàn khối nằm lơ lửng giữa cột. Mobile vẫn xếp dọc theo nội dung. Banner bỏ seam vé/dashed/nút khoét trang trí, metadata tiếp nối cover bằng nền giấy và padding.
- ExpenseOverview bỏ đường borderLeft giữa metrics/chart, dùng nền action.hover bo góc với padding cho chart. Sidebar phân nhóm bằng khoảng cách thay borderTop. Giữ divider dữ liệu hàng để còn dễ đối chiếu, không đổi theme toàn cục.
- SettlementOverview gom MyBalanceCard+gợi ý cùng cột trái, bảng thành viên bên phải từxl; hai cột stretch theo hàng, lịch sử bên dưới full width. Màn hẹp xếp dọc, không đổi bộ lọc/pagination/quyền/callbacks.
- ProfileCollections bỏ cap1040 ở vùng nội dung lệch trái; header/tab cùng lề, tab max480px, region paper đủ chiều rộng giúp empty state căn giữa vùng nội dung thực. TemplateLibrary/MyTemplates embedded lên4card/hàng ởxl, giữ2 ởlg và mobile hiện có.
- Kiểm chứng lint/typecheck/test hồi quy/build; không browser/smoke theo phạm vi hiện hành. Không API/BE/DB/deploy.

## Home cùng hàng,4menu trip và Cá nhân cân nhóm — 04/12/2026

- Theo4yêu cầu mới: OverviewDetails sở hữu summary row; bên trái ActiveTripBanner+4shortcut, bên phải3budgetcards cùng một hàng từlg, mobile xếp dọc. Overview bỏ banner riêng để không nhân đôi; preparation/upcoming/places/templates vẫn giữ và upcoming không có ở trip kết thúc/hủy.
- TRIP_WORKSPACE_ITEMS trong base/components/layout/navigation/trip-workspace.tsx là metadata chung cho sidebar, mobile route tabs và Home shortcuts. Desktop hiển thị Lịch trình/Chi tiêu/Chia tiền/Ghi chú dưới tên trip, giữ query tripId và active từng route riêng (expenses không còn nhận cảsettlement). AppTabSection.navigationSx ẩn hẳn hàng navigation ở desktop1200+ nên không giữ gap trống; mobile/tablet vẫn có4tabs.
- Bỏ entry Trợ lý AI khỏi sidebar theo yêu cầu. Không xóa route /ai hoặc chức năng tạo lịch trình AI trong planner; thay đổi này là điều hướng, không xóa nghiệp vụ. Navigation labels Ghi chú thêm đúngVI/EN; không dùng casts để né kiểu bản dịch.
- ProfileView đưa account group vào slot SettingsView.account: desktop hàng1 account/application, hàng2 notifications/security, logout gọn căn phải hàngcuối; mobile xếp dọc giữ thứ tự và vùng bấm. Edit profile/collection/password/delete/about/notification/logout callbacks giữ nguyên. Không BE/API/DB.
- Regression tests kiểm tra Home summary có đúng1banner/1links/1budget, sidebar đủ4triproutes/khôngAI/giữtripId, active menu không chồng nhau, các action settings vẫn mở đúngdialog và logout đúngcallback. Lint/TypeScript/production build/tests liên quan; không browser/smoke hoặc thiết bị thật theo phạm vi hiện hành.

## Chỉnh UI theo4ảnh desktop và popup co nội dung — 04/12/2026

- User yêu cầu sửa tiếp Trang chủ/AI/Lịch trình/Ghi chú theo ảnh và popup ít dữ liệu tránh cuộn. OverviewDetails bỏ cả cột Upcoming khi trip COMPLETED/CANCELLED/DELETED hoặc đã qua ngày theo getTripTiming; trước đây child return null nhưng wrapper vẫn chiếm nửa hàng, đẩy ngân sách sang phải. Không đổi dữ liệu/status chuyến. Shortcut home dùng các nút48px desktop; gợi ý điểm đến wrap4/6cột trên desktop, mobile vẫn rail.
- Trang AI card rộng1040px, AiPlannerFields thêm layout columns chỉ dùng ở trang desktop: cấu hình/chuyến/people/budget bên trái, style/notes bên phải. Dialog mặc định stacked; mobile vẫn một cột. Trip selector là slot chung, chỉ render một lần; giữ ngân sách primary, locked fields, pending và submit payload/callbacks.
- Lịch trình chia map/thông tin theo0.85/1.15, map desktop bo token card/bỏ fade đáy, date tabs desktop gọn không giãn kín hàng, giữ scroll root/fit markers/mobile. Notes bỏ giới hạn1040px của toàn trang; khung hội thoại paper toàn chiều ngang, nội dung và composer giới hạn1040px ở giữa khung. Giữ ref/log/scroll-anchor/long-press/edit/delete/image.
- Dialog thường height auto, maxHeight theo viewport thực (bỏ cap760px), DialogContent flex0/1/auto, AppPageLoadingProvider.fitContent giữ wrappers theo nội dung. Fullscreen và contentScroll=children giữ cơ chế fill/scroll riêng. NotificationInbox desktop bỏ height640px và scroll lồng; ActivityLogDialog bỏ giới hạn60vh bên trong để dialog body sở hữu cuộn. Không dùng overflow hidden toàn cục để che nội dung dài.
- tests/ui-screen-regressions.test.mjs kiểm tra ended/cancelled/date-based home không tạo cột Upcoming, ngân sách/sections khác còn; cùng controls/payload callbacks/locked fields ở2layout AI và pending; loading tokens trong popup không unmount dữ liệu. ESLint/TypeScript/build và tests liên quan; không browser/smoke/thiết bị thật theo phạm vi hiện hành, chưa xác minh pixel/scroll thực tế. Không BE/API/DB/deploy.

## Trùng tu UI web và bố cục desktop — 04/12/2026

- User yêu cầu làm mới toàn bộ UI theo hướng gọn/dễ dùng/bám project, sau đó làm rõ desktop có thể khác mobile. Đây là thay đổi bố cục được user cho phép, không chỉ refactor code. Giữ palette/font/radius tokens, API, quyền, dữ liệu, callbacks và các workflow hiện có.
- Desktop từ1200px dùng AppDesktopSidebar216px với các đích điều hướng sẵn có và shortcuts Lịch trình/Tài chính/AI theo activeTrip; dùng AppNavigationLink và query tripId, không thêm store hoặc luồng chọn chuyến khác. Header bỏ menu chính/brand trùng trên desktop đã đăng nhập; khách vẫn có top navigation. Mobile/tablet giữ dock. AppDeviceHint không còn render vì desktop có bố cục riêng.
- src/base/theme/layout.ts tập trung page gutters16/20/24px, page gap16/20px, form gap16px và cỡ tiêu đề. AppPageContainer/AppPageHeader/AppSectionHeader và các form dùng cùng token. Nội dung card dùng nền đặc; glassSurface chỉ dùng blur cho navigation/overlay/panel. Finance dùng radius chung, header56px và action44px, giảm đệm so với bản cũ.
- Trang chủ: cover thấp hơn, lịch trình sắp tới và tóm tắt ngân sách chia cột trên desktop, giữ các điểm vào/chỉ số. Chuyến đi: card desktop ảnh132px, metadata gọn, menu Sửa/Xóa của owner ở góc trên bên phải cạnh ngôi sao; bộ lọc desktop gom hàng, mobile giữ card ảnh cũ. Không mở quyền menu cho người ngoài owner.
- Cá nhân: account và settings chia cột desktop; AI/collection/template headers bám lề trang, nội dung có giới hạn chiều rộng. Chia tiền chia cột gợi ý/thành viên ởxl để đủ chỗ bảng, lịch sử full width. Lịch trình giữ map trái/thông tin phải và timeline cuộn riêng; không tăng height card hoạt động. Notes giới hạn chiều rộng, giữ composer/list cuộn riêng. Auth/template banner/empty state gọn hơn; input search/filter giữ44px và chữ16px trên mobile.
- Đánh đổi: desktop có thêm cột điều hướng216px nhưng các lối vào luôn nhìn thấy; chia cột giảm cuộn nhưng bảng rộng chỉ chia từxl. Không ép mọi màn thành grid hoặc thu nhỏ hit area để tăng mật độ.
- Kiểm chứng code: ESLint src, TypeScript và production build; tests/ui-navigation.test.mjs kiểm tra tripId navigation, shortcuts và quyền/callback card sau di chuyển menu. Test startup/version/packing giữ chạy. Full suite có2test auth-refresh lỗi trước sửa UI (mock location.replace và đếm clear-session); không thay auth để làm xanh test. Không browser/smoke hoặc thiết bị thật theo phạm vi kiểm chứng hiện hành; cần kiểm tra trực quan ở375/768/1280/1440/1920px trước release. Không deploy/restart/BE/DB.

## Xem tất cả Lịch trình nổi bật mở Khám phá — 03/12/2026

- TemplateLibrary compact đổi AppSectionLink Xem tất cả từ /templates sang /explore. Overview (chưa trip) và OverviewDetails (có trip) cùng dùng component này nên cả hai mở Khám phá. Rà các entry browse/use-template: UseTemplateButton, PlanHeader, saved-empty CTA và navigation đều đã /explore. Giữ route chi tiết /templates/{id}, login returnTo và back-context của trang thư viện. Scoped ESLint/TypeScript qua; không browser/smoke.

## Dòng thông báo dịch trái nhẹ — 03/12/2026

- User xác nhận muốn chỉnh danh sách trong hộp thông báo. NotificationListItem giảm padding trái10→4px, icon/nội dung/thời gian sang trái6px; hàng invitation actions cùng inset. Giữ padding phải10px, vị trí dialog, group heading, count/bell/toast và swipe/actions. Scoped ESLint/TypeScript qua; không browser/smoke/device.

## Đồng bộ icon Thành viên mọi nơi — 03/12/2026

- User yêu cầu đổi cả các nơi khác đang dùng icon Thành viên. Tất cả icon nhóm dùng PeopleOutlineRounded: header/workspace, empty member list (đã đổi), fallback AppAvatarStack, chọn role MEMBER trong InviteMemberForm/EditMemberRoleDialog, mọi member notification trong NotificationListItem và collaboration trong AboutDialog. Giữ icon action PersonAdd/GroupAdd vì có dấu cộng biểu thị mời/tham gia, cùng icon hồ sơ cá nhân/quyền quản lý hiện có. Không đổi dữ liệu, quyền hay callbacks. Scoped ESLint/TypeScript qua; không browser/smoke.

## Badge số thông báo gọn hơn — 03/12/2026

- NotificationBell giảm badge MUI mặc định20px/font12 xuống14px/font9, minWidth14px/padding ngang3px để vẫn đủ99+. Dời anchor vào2px để cân icon chuông20px. Áp dụng cùng component ở dock/header; giữ vùng chạm44px, count/max99/ẩn0 và aria-label hiện có. Scoped ESLint/TypeScript qua; chưa browser/smoke/thiết bị thật.

## Bottom selected nằm ngang theo ảnh — 03/12/2026, đính chính mới nhất

- User yêu cầu tab selected mở rộng trong dock, icon + nhãn nằm ngang trong highlight dạng pill ở cả mobile nhỏ. Bỏ phương án chữ dưới icon của lần sửa trước. AppBottomNavigation dùng Flexbox: các tab icon/notification giữ44px tối thiểu, selected basis104px và được co/nở theo chỗ còn lại; nhãn quá dài ellipsis, tooltip/aria-label giữ đủ. Highlight nằm trên chính button để luôn khớp chiều rộng khi co, bỏ indicator absolute và override chia đều dưới420px. Giữ FAB ngoài dock, avatar, navigation callbacks,56px dock, safe area và reduced motion.
- Scoped ESLint/TypeScript qua; chưa browser/smoke/thiết bị thật.

## Backend hiện hành, mobile navigation, startup và cập nhật phiên bản — 03/12/2026

- Theo user, backend hiện hành là `/home/hanbiro/lou/vivu-be`; các đường dẫn Core cũ trong lịch sử bên dưới không còn là source để sửa BE. Bốn sửa lần này nằm ở FE `trip-budget-web`.
- Mobile dưới420px trước đây ẩn toàn bộ nhãn, kể cả tab selected. Giữ icon mọi tab; selected hiện chữ dưới icon ở màn nhỏ, các màn lớn giữ chữ ngang; giữ dock/actions/44px/aria-current. Thành viên dùng PeopleOutlineRounded ở AppTripBar và cả hai dạng AppTripWorkspaceHeader.
- AppStartupHost giờ bao children và chia sẻ token loading qua useStartupLoading. AppLoadingState và AppLoadingOverlay đăng ký ngay layout effect; Vi Vu startup giữ đến khi auth/route/page-data không còn pending qua hai animation frames. Nội dung phía sau inert/aria-hidden, không render mascot page-loading trong startup. Hoàn tất một lần/document, các lần tải sau dùng mascot/component loading cũ. Bỏ preload mascot toàn root; AppMascot vẫn tự preload khi thực sự render.
- Production build nhúng một version (deployment env hoặc UUID) vào browser và GET /api/app-version với no-store ở browser/server/CDN; deploymentId cùng version theo cơ chế Next. AppUpdateListener kiểm tra lúc mount/pageshow/visible/online, dedupe10s/in-flight, timeout8s và cleanup/abort. Khác version thì reload một lần; đã có input/change, focus editor hoặc dialog thì hiện Snackbar VI/EN với nút cập nhật, không tự làm mất nội dung. Offline/response lỗi không chặn app. FCM worker hiện không cache HTML/assets nên không xóa service worker hay cache notification.
- Cơ chế chỉ có hiệu lực sau khi deploy FE và thiết bị tải được bản này ít nhất một lần. Không thể thêm listener vào JavaScript bản cũ đã nằm trong memory. Chưa chứng minh nguyên nhân UI cũ trên thiết bị (có thể là suspended document/router/CDN); không khẳng định đã sửa một service-worker cache không tồn tại.
- Full `npm test`:7/9qua,2test cũ auth-refresh lỗi do mock location.href không có replace và mock đếm clear-session như refresh; interceptor/test cũ không thay đổi.
- Kiểm chứng: production build, TypeScript, scoped ESLint và6tests mới (2startup lifecycle/hook;4version-check reload/defer/offline/concurrency/disposal) qua. Không browser/smoke/device thật; cần đối chiếu layout mobile và luồng chuyển app trên iPhone sau deploy. Chi tiết: docs/mobile-startup-updates.vi.md.

## Mascot tải ảnh sớm hơn chữ — 02/12/2026

- AppMascot dùng background sprite73–80KB chỉ được browser phát hiện khi áp CSS, gây chữ hiện trước ở cold cache. RootLayout thêm preload ảnh loading typing.webp ngay head (dựa MASCOT_ANIMATIONS), AppMascot gọi ReactDOM preload đúng sprite trong render để SSR xuất resource hint cho từng mood và client báo tải sớm; không preload cả12ảnh. Giữ CSS animation/reduced motion/semantics và layout hiện có. Không trì hoãn chữ để chờ ảnh.
- Scoped ESLint/TypeScript qua; kiểm tra renderToStaticMarkup thật xác nhận preload và background cùng URL cho loading/welcome/empty/error. Không browser/smoke hay đo mạng thực; vẫn có thể trễ khi ảnh chưa có cache/mạng chậm, không cam kết ảnh luôn hiện đồng thời chữ.

## Thu nhỏ nút sáng/tối — 02/12/2026

- AppThemeToggle giảm hình SVG84×38 xuống72×33 (~14%), wrapper88→76px rộng và giữ44px cao cho vùng bấm. Giữ switch semantics, animation và logic/theme dùng chung. Scoped ESLint/TypeScript; không browser/smoke hoặc thêm test style tĩnh.

## Tim và số lượt cập nhật ngay — 02/12/2026

- User thấy count không đổi sau tim/bỏ tim: Core save/unsave hiện trả ApiResponse<Void>, FE trước đó chỉ setCounts khi response có likeCount. useTemplateSaves nay overlay liked/count ngay trước request, clamp0 và khóa gửi trùng. Thành công response rỗng vẫn commit số dự tính; response có liked/likeCount dùng giá trị server. Lỗi xóa overlay để trả đúng số/tim đã xác nhận; giữ auth metadata khi replaceData. Guard ids scope/unmount không ghi status của danh sách khác khi request cũ xong.
-4tests hook thật với promise trì hoãn qua: cập nhật trước response/cặp PUT-DELETE/empty success, rollback cả hai chiều/zero, authoritative count/source refresh, late completion scope/unmount. Scoped ESLint/TypeScript qua. Không browser/smoke/provider thật hoặc thay BE/DB. Kiểm tra trước chỉ xác nhận component render count, chưa bao phủ mutation response rỗng; đây là sửa nguyên nhân thực tế.

## Tim trên thẻ Khám phá — 02/12/2026

- User đính chính góc trên phải: ExploreItineraryCard chuyển TemplateSaveButton từ hàng ngày/điểm đến lên hàng tiêu đề, căn phải bằng Flexbox, sibling với nút mở lịch trình để không lồng button. Giữ likeCount/hideZeroCount/selected và xử lý lưu hiện có; metadata có thêm chiều ngang. Không thay TemplateCard thư viện (đã trên phải). Scoped lint/TypeScript; không browser/smoke.

## Sắp xếp ba input AI — 02/12/2026

- Điểm đến và Số ngày (cùng disabled theo trip) nằm cùng hàng; điểm đến flex1/minWidth0, số ngày96px. Số người nằm hàng tiếp theo full width. Bỏ helper thường giữa các ô, giữ lỗi bắt buộc. Áp dụng form chung trang AI/dialog; giữ input tiền primary như user yêu cầu. Scoped lint/TypeScript và5AItests; không browser/smoke.

## AI thiết kế: form chung, khóa điểm đến và trạng thái chờ — 02/12/2026

- AiPlannerDialog và trang /ai dùng chung AiPlannerFields/useAiPlannerForm. Điểm đến và số ngày disabled theo chuyến đi; scope key theo trip/destination/dates/currency/session để không mang form sang chuyến khác. Dùng shared AppSelect cho chọn trip, AppTextArea cho ghi chú, AppFilterChip cho phong cách. Bỏ sidebar mẹo và các đoạn hướng dẫn dài.
- Ngân sách phải dùng AppNumberInput emphasis="primary", placeholder0 và currencySuffix như các form chi tiêu/hoạt động/đặt ngân sách. User đính chính không dùng compact cho ô tiền chính; compact chỉ dành phân bổ nhỏ hiện có. Không tùy biến style tiền riêng trong AI. VND giữ default5triệu; tiền khác để trống thay vì áp cùng số5triệu.
- Pending thay form bằng một AppLoadingIndicator + trạng thái live “Đang tạo lịch trình”, điểm đến/số ngày và thông tin hoạt động sẽ được thêm. Bỏ khung nét đứt/câu AI đang tư duy; không giả phần trăm/phase vì API đồng bộ. Chặn submit trùng, giữ dữ liệu khi lỗi, bỏ raw provider error. Lỗi đề nghị kiểm tra lịch trình trước tạo lại vì timeout có thể xảy ra sau khi server lưu; không tự retry. Thành công trang AI chuyển ngay /plan?tripId, bỏ timeout1200ms; dialog refresh theo callback hiện có. Không gọi callback thành công sau unmount.
- TypeScript/scoped ESLint/production build qua;30tests liên quan qua (5AI: validation/payload, duplicate/failure/unmount, locked fields/pending, dialog session/success, immediate navigation;25regressions). Sau đính chính tiền chạy lại scoped lint và5AItests. Không browser/smoke hoặc provider thật; chưa xác minh hình thức trên thiết bị. Không thay BE/API/DB.

## Dùng mẫu từ Lịch trình mở Khám phá — 02/12/2026

- UseTemplateButton (khi chưa có trip) và menu Dùng mẫu của PlanHeader đều chuyển /explore thay /templates theo yêu cầu user. Không đổi đường dẫn chi tiết/copy mẫu hoặc trang thư viện riêng. Regression actions trong plan-scroll cập nhật đích Khám phá.

## Lịch trình cuộn riêng, map thấp hơn và thông tin gọn — 02/12/2026

- Route /plan dùng contained flex chain AppShell→AppNavigationContent→AppPageLoadingProvider→AppTripWorkspace/AppTabSection→PlanOverview; main overflow hidden, giữ khối trip/tabs/map/day picker trong viewport. Chỉ region Lịch trình (header, day summary và cards) overflowY auto, keyboard-focusable; key trip/day reset scroll khi đổi ngày. AppShell luôn reset main scroll khi vào plan để không mang offset từ tab finance. Notes/explore giữ contained trước đó, màn khác vẫn cuộn cũ.
- PlanMapWorkspace giảm map từ clamp260px/38dvh/380px (desktop420) xuống mobile clamp120px/22dvh/190px, desktop clamp160px/24dvh/260px. Ban đầu thử18dvh nhưng user yêu cầu trả lại chút height nên chốt22dvh. Fade24px/inset24px để map nhỏ vẫn còn vùng fit stops. Không thêm nền/bo góc khối top.
- PlanOverview bỏ reserve bottom FAB lặp (outer section đã chừa bottom navigation), region scroll có padding cho rail focus và cuối danh sách/FAB. InfiniteScrollTrigger dùng root=timelineRoot và chỉ enabled khi root đã mount; kéo reorder vẫn cùng danh sách. Empty day nối lại onAddActivity vào CTA hiện có.
- PlanHeader title17/19px, summary12px gom số ngày/hoạt động/chi phí; bỏ riêng chữ0đã hoàn thành, hoàn thành>0 vẫn hiện. Giữ đủ totals và toàn bộ actions/permissions. PlanDayToolbar gom full date, số hoạt động và Dự kiến/tiền thành flex row có wrap, giữ đủ năm và nhãn estimated, không thay dữ liệu.
- Scoped ESLint/TypeScript, production build và20web tests (17header/map +3scroll observer/current callback/cleanup, summary actions/zero count, day date/cost) qua. Chưa kiểm chứng cuộn thật/độ cao và map trên browser/thiết bị theo quy tắc bỏ browser/smoke; không BE/API/DB thay đổi.

## Tìm địa điểm khác khu vực trong khi vẫn gợi ý gần đó — 02/12/2026

- Theo yêu cầu mới, locality chỉ ràng buộc gợi ý tự động khi q rỗng; gõ từ khóa có thể tìm nơi khác, không hard-code tỉnh/thành. usePlacesSearch vẫn gửi q nguyên vẹn + destination làm context ranking; useActivityDiscovery cho phép q>=2 ngay cả chưa có destination. Heading khi gõ là “Kết quả tìm kiếm”; không gọi kết quả xa là khám phá quanh destination. Giữ debounce300ms, BE category filter, stale/error guards, lựa chọn địa điểm và maps/location.
- Core /maps/places bỏ circle30km/isNearby khi autocomplete, giữ focus optional. /maps/discovery q rỗng giữ circle30km/locality/classification; q có nội dung chỉ focus, không circle/isNearby, so tokens trên tên+address+display. OTHER typed tìm được cả vùng/địa chỉ, không ép POI. Context không resolve được vẫn tìm được q, không trả empty vì thiếu bias. Cache search/discovery BE/FE version mới để không dùng lại kết quả hẹp cũ. Lựa chọn này thay các ghi chú cũ bắt buộc locality cho mọi discovery có từ khóa.
- Đối chiếu tài liệu Vietmap autocomplete v4: https://maps.vietmap.vn/docs/map-api/autocomplete-version/autocomplete-v4/ (focus ưu tiên xếp hạng, circle_center/radius là giới hạn). 8web tests maps/category/marker và8Core MapsSearchScopeTest (+8PreparationServiceTest regression) qua; scoped ESLint/TypeScript/production web build qua. Core build/test trong /tmp/vivu-map-search.rEKhn9, không ghi target đang chạy. Không gọi Vietmap thật/browser/smoke hay restart/DB; cần triển khai Core mới cùng FE để dùng scope mới.

## Bỏ lớp blur hình chữ nhật của toàn top — 02/12/2026

- Ảnh tiếp theo vẫn lộ một vùng chữ nhật vì backdrop-filter dù background transparent. Bỏ hẳn frostedNavigation và backdrop-filter ở AppTabSection/AppTripWorkspace, trở lại wrapper transparent như ban đầu. Kính ở các control riêng (tabs/select) giữ theo component chung; không phủ lớp nền/blur lên toàn header. Quyết định này thay các thử nghiệm tint và blur-only trước đó. Chưa browser/thiết bị thật; sửa trực tiếp lớp compositing gây vệt, không đổi map/dữ liệu/điều hướng.

## Top chỉ blur và danh mục Explore đồng nhất — 02/12/2026

- User đính chính top không có nền/bo góc: frostedNavigation chỉ dùng backdrop-filter blur24px + WebKit, background transparent và radius0, không tint/viền/bóng; accessibility tắt blur. Không thêm surface riêng cho wrapper. Quyết định này thay phần tint78%/radius-panel bên dưới.
- PublishedTripPicker bỏ bộ icon riêng (la bàn/ghim); ánh xạ SIGHT→VISIT, FOOD→FOOD_BEVERAGE, STAY→ACCOMMODATION, OTHER→OTHER và dùng CATEGORY_CONFIG.icon + expense.categories giống AppCategoryChip. Tham quan/Chỗ ở/Khác khớp tên, icon và màu với nhãn trên thẻ. Nhãn danh mục filter/card cùng font12/icon16, card vẫn đo ResizeObserver để đưa phần dư vào +N. Không thay filter API, marker, chọn trip hoặc save.

## Top kính mờ theo ảnh tham khảo — 02/12/2026

- User đồng ý thử top mờ theo ảnh mới. Workspace bật frostedNavigation opt-in ở AppTabSection: tint primary.light7% trộn background.default, opacity78%, blur24px, radius-panel22px; bỏ viền/bóng/gradient trang trí và không thêm padding/khung trắng. Chỉ nhóm Lịch trình/Chi tiêu/Chia tiền/Ghi chú áp dụng, các tab khác giữ nền cũ. glassSurface thêm options backgroundColor/opacity/blur để tái sử dụng fallback accessibility; dark mode theo palette, không hỗ trợ blur/giảm trong suốt/tăng tương phản dùng nền tint đặc. Lựa chọn này thay lần revert top trước đó, không khôi phục nền paper92%.

## Danh mục hoạt động chưa chọn — 02/12/2026

- MuiMenuItem áp dụng selectedSurface cả .Mui-selected.Mui-focusVisible: khi sheet autofocus vào mục hiện có, MUI không được thay nền sang alpha nhạt trong khi giữ chữ trắng. Áp dụng chung cho menu/select hiện có, giữ focus và selection đúng.
- AddActivityForm không mặc định FOOD_BEVERAGE khi nhập thủ công; state rỗng hiện “Chọn danh mục”, sheet không tick mục nào. AppSelect có emptyLabel opt-in, shrink label để không chồng placeholder; không thêm option giả vào danh sách. Danh mục từ initialValues và lựa chọn Khác tường minh vẫn giữ. Discovery vẫn gợi ý Ăn uống ban đầu nhưng chỉ chốt danh mục khi người dùng chọn nhóm/chọn địa điểm. Submit chưa chọn category gửi undefined theo contract optional hiện có, không đổi default BE hay form sửa.

## Card chuẩn bị và gợi ý hành lý AI — 02/12/2026

- OverviewDetails có PreparationCard sau shortcuts: GET /trip/{id}/preparation do BE tính số checklist còn thiếu và ngày trống; query scoped userId/tripId, không tái lọc records trên FE, không render trạng thái thiếu dữ liệu thành nhắc nhở. Hoàn thành hết việc hoặc trip kết thúc/hủy thì ẩn card. CTA checklist=1 mở thẳng ChecklistDialog; dayId chuyển đúng ngày trống (ngày chưa tồn tại thì vào plan để luồng cũ khởi tạo). Giữ PlanEmptyState/Add CTA của ngày hiện tại, không thêm card nhắc trùng.
- ChecklistDialog hiện số mục còn chuẩn bị và PackingSuggestionCard cho thành viên có quyền ghi. Chỉ gọi POST /trip/{id}/preparation/suggestions?language=vi|en khi bấm Gợi ý mang theo. Chọn từng món rồi mới dùng useCreateChecklist hiện có; thêm tuần tự, giữ thành công và retry phần còn chọn khi lỗi. Gợi ý đã có được disable để tránh thêm trùng trong phiên.
- Nút Ẩn gợi ý/Xem gợi ý AI lưu localStorage scoped user+trip, không hiện lại sau refresh cùng trình duyệt; chưa đồng bộ lựa chọn giữa thiết bị. Scope user/trip/dates/destination/locale remount phần AI, không đưa kết quả chuyến cũ vào chuyến mới. Không sinh push/popup hoặc gọi AI tự động.
- BFF dùng cookie auth, same-origin POST, ID/language allowlist, body{} do server tạo, no-store, timeout15s(summary)/45s(AI), AbortSignal; không forward weather/identity tùy ý từ browser. AI dùng Gemini/Core hiện có và dự báo BE, FE chỉ hiện phạm vi ngày/nhiệt độ khi response có weather thật.
- Scoped ESLint/TypeScript, production build và24web tests liên quan qua (4preparation: CTAs/ẩn card khi đủ, opt-in AI/thêm một phần/retry, prefs per user-trip, BFF guards);8Core tests qua ở /tmp/vivu-preparation.f9SHLf. Không browser/smoke, provider thật, DB hay restart. Cần triển khai Core mới cùng FE, không migration; yêu cầu cấu hình GEMINI_API_KEY hiện có để AI hoạt động.

## Hoàn tác lớp nền riêng ở đầu workspace — 02/12/2026

- User yêu cầu revert vì nền glass92% tạo khối trắng riêng sai UI. Khôi phục AppTabSection nền transparent + SEGMENTED_RADIUS như trước hai lần thử nền đặc/glass; glassSurface trở lại chữ ký và giá trị cũ, bỏ options vừa thêm. Chưa áp dụng giải pháp thay thế cho bản đồ hiện xuyên khi cuộn. Không đổi map, tab, dữ liệu hay các sửa khác.

## Nội dung rỗng của thông báo — 02/12/2026

- NotificationInbox: tab Chưa đọc rỗng hiện “Bạn đã đọc tất cả thông báo”; tab Tất cả rỗng giữ “Chưa có thông báo”. Thêm key notification.allRead ở VI/EN; giữ bộ lọc BE, loading/error và thao tác hiện có.

## Loading theo phạm vi, địa chỉ và chuyển trang — 02/12/2026

- Mascot chỉ dành cho tải trang. AppLoadingState local dùng AppLoadingIndicator; các thẻ overview/sidebar/budget, danh sách thành viên, timeline và thư viện embedded/compact dùng local. AppTable mặc định local; caller vẫn có thể chỉ định page cho lần tải trang đầu. Dialog và vùng Bộ sưu tập dùng AppPageLoadingProvider variant=component để overlay chỉ hiện icon; tab trang vẫn giữ mascot.
- ActiveTripBanner giới hạn địa chỉ một dòng có ellipsis, minWidth=0/maxWidth=100%, giữ địa chỉ đầy đủ trong title. Không sửa dữ liệu địa chỉ.
- AppLink bọc NextLink và dùng AppNavigationProvider để phản hồi ngay khi chuyển trang; áp dụng cho Bộ sưu tập, back, section link, workspace link và các liên kết thư viện mẫu. Tôn trọng onNavigate preventDefault, scroll và native link behavior. Thêm profile/loading.tsx làm route boundary, dữ liệu bộ sưu tập vẫn tải phía client.
- Scoped ESLint/TypeScript qua; 15 tests mobile-profile-header qua, gồm local/page loading và navigation cancellation. Toàn bộ 23 tests: 21 qua, 2 auth-refresh lỗi có sẵn do mock location.href trong khi code dùng location.replace và đếm clear-session như refresh; không sửa auth trong task này. Không chạy browser/smoke theo quy tắc project, giao diện thiết bị thật chưa kiểm chứng.

## Quay lại build/deploy Docker — 26/11/2026

- User xác nhận “back lại” nghĩa quay lại build/deploy, KHÔNG hoàn tác/xóa cấu hình. Tiếp tục bộ deploy/oracle: FE Vercel; VPS Core/Postgres/Redis/Caddy. Compose YAML parse được, Dockerfile/schema/Caddyfile tồn tại. Máy hiện tại không có docker/podman/buildah/nerdctl, chưa build image/start container hay deploy/live DB.
- Cập nhật docs/cloud-docker-deployment.vi.md của web: SQL embedded mục18 đồng bộ nguyên văn schema-current.sql hiện tại, gồm notes/revisions/image enum; đếm đúng số bảng. Nhắc init chỉ chạy với PG volume mới, update dữ liệu cũ dùng migrations không down -v. Không sửa SQL nguồn hay DB.
- Đã tra nguồn chính thức: Oracle Always Free A1 tài liệu hiện ghi2OCPU/12GB, home region, thiếu capacity và idle reclaim có thể xảy ra; Singapore là region hiện có. Nhà cung cấp VN tìm được chủ yếu trial (VietnamServer3ngày), LightNode là credit thưởng nạp tiền không phải VPS free lâu dài. Không tạo tài khoản/tài nguyên hay nâng cấp trả phí cho user.

## Rà toàn FE: interface props, feature hooks, filter BE — 26/11/2026

- User yêu cầu props có interface ngay trên hàm, không inline object ở const/function; hook theo nền project và mọi bộ lọc danh sách dùng BE. Đã AST-scan toàn src: tách120literal params top-level/109file +7literal lồng +2intersection props;0inline object parameter types còn lại.25interface chỉ dùng1nơi được chuyển sát ngay trước hàm. Interface dùng chung/import không nhân bản. Picker single/range vẫn giữ discriminated union của các interface variant để không nới sai value/onChange; wrapper Button/TextArea/loading/theme dùng interface.
- ESLint frontend-rules/named-parameter-interface chặn inline parameter object. Feature components bị cấm import Axios/axiosClient/axios methods/base generic request hooks hoặc dùng fetch trực tiếp; gọi named feature hook trên useQueryGet/useInfiniteQueryGet/useMutationPost/Put/Request sẵn có. Các màn danh sách và AppSelectInput thêm chặn .filter để không tái lọc records ở FE; metadata/form selection/formatting/validation/đồ thị không phải bộ lọc người dùng.
- Chuyển query/API ra7feature hooks: useTripFilterOptions, useTripNoteHistory, useAcceptPolicies, useNotificationPreferences, usePublicTripViewer, useNotificationActions, useDisableNotifications. Member accept dùng useAcceptMember có dynamic endpoint/payload ID và body{}, giữ quyền/AbortSignal/notification flow. Public viewer dùng base query cache.replaceData sau join thành công, không khóa INVITED mãi khi server trả ACTIVE, không ghi cache của token mới khi request token cũ về trễ. Receipt errors dùng normalizeApiError. Không sửa implementation Axios/auth.
- Dropdown điểm đến MyTrips tìm trên BE qua destinationSearch (debounce300ms), queryKey+params đồng bộ, bỏ stale matches và giữ currencies/visited tags khi gõ. AppSelectInput pass-through filterOptions, AppSelectSheet không matchesSearch/filter option ở FE; cả hai phát onSearchChange và hiển thị loading/error từ query. Checklist8loại tĩnh dùng select trực tiếp thay searchable. useActiveTripMembers lấy status=ACTIVE từ BE, các caller permissions/avatar/expense không còn filter ACTIVE trên dữ liệu all-members ở FE.
- Core bổ sung destinationSearch ở filter-options (unicode/đ không dấu/case/trim/max200) và optional status ở members, derived JPA query status+isDel=false+createdAtAsc sau kiểm tra membership. API cũ overload giữ tương thích, không migration. Phải nạp/restart Core mới để tìm/lọc đúng; không tự restart/liveDB.
- Kiểm chứng: AST inline0, lint toàn567source files0errors/0warnings,25web tests gồm lint guard/queryparams/native server select/stale cache/notification IDs bodies signals/softrefresh/record actions/auth;8Core targeted tests qua offline source copy /tmp/vivu-fe-rules-core.pWltqQ. Auth test harness cũ đổi mock href→replace, không tính clear-session là refresh, expectation retry401 kết thúc login đúng implementation hiện có. TypeScript/build kiểm tra; không browser/smoke/thiết bị thật. Không ghi live target/classes/DB.

## Chia tiền lọc/phân trang BE và kéo tải lại mềm — 26/11/2026

- User yêu cầu luôn filter ở BE; các đoạn FE filter/slice client ở Chia tiền trước đây đã bỏ. GET /trip/{id}/settlement/workspace mới trả summary +3PageResponse(items,pagination), mỗi page3mục: memberStatus ALL/OWED/OWES/SETTLED, memberPage, historyStatus ALL/PENDING/CONFIRMED, historyPage, suggestionPage (0-based). FE truyền tất cả params trong queryKey+request, chỉ map items và dùng counts/page do BE trả; đổi filter/trip reset page, BE clamp và FE lưu page đã clamp.
- Core tính full summary trước rồi filter/page derived lists ở service để không thay net balance/tổng tiền/gợi ý; PENDING gồm DELETE_PENDING cũ, ALL giữ CANCELLED/REJECTED, ordering có tie-break. Snapshot summary đầy đủ vẫn phục vụ member options và kiểm tra pending cho form, không dùng lọc/page hiển thị. Endpoint summary cũ giữ tương thích. BFF mới cookie auth, allowlist filter/page0..5000/ID, no-store, timeout15s. Không migration. Cần cập nhật/restart Core bên ngoài trước khi dùng web mới; không tự restart.
- Loading Chia tiền: lần đầu1AppLoadingState; đổi filter/page/refetch giữ snapshot,1AppLoadingIndicator nhỏ ở header, vùng lists inert/aria-busy và FAB disabled, không3mascot. Refresh503 giữ data+inline error;401/403/404 ẩn cached data.
- Nguyên nhân kéo refresh toàn trang là default usePullToRefresh gọi window.location.reload. Thay bằng refreshActiveData bus; useQueryGet/useInfiniteQueryGet chỉ subscribe khi mounted+enabled, cleanup khi tắt/unmount. Đợi allSettled, dedup lúc pending, giữ React state/scroll/tab; không document reload/router.refresh. Gesture/threshold/delay/nested scroll/dialog guards và disable riêng plan giữ nguyên. AppFloatingActionButton thêm opt-in disabled.
-14web tests settlement-notes-ui gồm server params/key/BFF validation, controlled views, loading1indicator/cached+denied, refresh bus và2lần gesture không reload.5SettlementWorkspaceTest qua offline Maven trong /tmp/vivu-settlement-be.uci51C để không ghi live target/classes; filters/page/order/totals/permission/validation/clamp. TypeScript/scoped ESLint qua; không live DB/migration/restart/browser/smoke.

## Bộ lọc Chia tiền nhỏ gọn và không mất Tất cả — 26/11/2026

- Root cause history filter: AppFilterChipGroup mặc định allValue='' nhưng historyFilter dùng ALL; bấm option ALL đang chọn trả'' khiến không chip được chọn và ternary filter cũ rơi vào CONFIRMED. Truyền allValue=ALL, type HistoryFilter union3giá trị, branch so item.status với giá trị filter hiện tại. Bấm ALL lặp giữ ALL; bấm lại pending/confirmed về ALL, luôn1mục active.
- AppFilterChip/AppFilterChipGroup thêm opt-in compact: chip36px thay44px, pseudo dọc±4 giữ hit44, group padding dọc4px đủ chứa hit area. Chỉ bật hai nhóm filter member/history ở Chia tiền; nhóm khác giữ sizing/toggle cũ.
-9tests settlement-notes-ui qua, thêm kiểm tra component chip thật khi click lặp ALL/pending/confirmed và filter mặc định ở màn khác. TypeScript/scoped ESLint qua; không browser/smoke theo quy tắc project.

## Căn thông tin chi tiết từng người — 26/11/2026

- MemberBalancesTable mobile tách2cột độc lập: tên/Đã chi/Phần cần góp bên trái spacing4px; net amount/tag trạng thái bên phải spacing4px. Top hai cột cùng hàng, tag không còn làm tăng chiều cao hàng Đã chi và gây gap không đều sang Phần cần góp. Avatar vẫn căn giữa theo toàn cụm, row padding/divider/pagination giữ cũ.
- Right max48%, gap12px, label/name minWidth0; tiền/text dài wrap an toàn, không thay số tiền/status/API/desktop. Chỉ sửa test cũ bỏ truy cập sâu JSX phụ thuộc layout; không thêm test style tĩnh. Scoped ESLint/TypeScript và7tests settlement-notes-ui qua, không browser/smoke.

## Thao tác bên trái ngang hàng tag bên phải — 26/11/2026

- Đính chính mới nhất: mobile giữ tên/ngày trái và tiền/method phải ở hàng trên; hàng dưới là actions căn trái ngay dưới ngày và status chip bên phải. Dùng một Flex row alignItems:center cho hai bên để tâm nút thẳng hàng tâm tag, không đưa nút qua phải. Gap10px giữa nút và khoảng cách hai hàng4px, giữ native/pseudo hit area44px. Desktop actions dưới ô ngày căn trái.
- Scoped ESLint/TypeScript và7tests settlement-notes-ui; không browser/smoke.

## Căn phải thao tác khoản trả — 26/11/2026

- User đính chính cụm Hủy ghi nhận/Xác nhận/Từ chối phải thẳng mép phải. Mobile đưa actions ra khỏi cột tên/ngày, đặt sau hàng identity+amount trong vùng identity đầy chiều ngang; justifyContent:flex-end nên mép nút trùng mép tiền/method/status. Giữ phía dưới ngày giờ, không tăng chiều rộng nút. Desktop vẫn dưới ngày trong ô ngày, căn phải.
- Gap nút8→10px, khoảng đệm trên6→8px (thêm2px nhẹ). Giữ vùng chạm44px, quyền và xác nhận hủy. Scoped lint/TypeScript và7tests settlement-notes-ui; không browser/smoke.

## Ai trả cho ai phân trang và thao tác dưới ngày giờ — 26/11/2026

- SuggestedSettlementsList thay Xem tất cả/Thu gọn bằng AppPagination3gợi ý/trang, clamp khi danh sách giảm, key tripId về trang1 khi đổi trip; header vẫn tổng số gợi ý. Giữ hasPendingPayment và canSettle trên từng gợi ý, không tạo ghi nhận trùng lúc pending.
- Theo đính chính cuối của user: Hủy ghi nhận là nút text nhỏ trực tiếp, không qua ba chấm. Cả Hủy ghi nhận và Xác nhận/Từ chối đặt ngay dưới ngày giờ, căn trái trong cột danh tính mobile và ô ngày desktop; bỏ cột thao tác trống cuối bảng. Chỉ pending có quyền mới hủy, vẫn AppConfirmDialog, disabled khi busy.
- Nút xác nhận/từ chối/hủy ghi nhận/legacy cancel-deletion bỏ flex-grow, font11px/padding8×4/minHeight32; pseudo ::after mở hit area dọc44px và parent py6 chứa vùng bấm. Giữ wrapping trên màn hẹp, không đổi quyền người xác nhận hoặc action APPROVE/REJECT/CANCEL.
-7tests settlement-notes-ui qua gồm pagination gợi ý, đúng item sau chuyển trang, pending/quyền, hủy→xác nhận, busy và quyền approve/reject, vị trí thao tác trong ô ngày. TypeScript/scoped ESLint qua. Không browser/smoke theo quy tắc project.

## Phân trang Chia tiền và lịch sử ghi chú gọn — 26/11/2026

- MemberBalancesTable và SettlementHistoryTable phân trang client độc lập3mục/trang, mobile/desktop cùng lát dữ liệu, chỉ hiện AppPagination khi>3; lọc trước phân trang, đổi filter/trip về trang1, tự clamp khi trang cuối mất dữ liệu. Header vẫn đếm tổng danh sách. Không đổi API/tổng tiền/quyền/xác nhận hủy.
- SettlementStatusChip dùng AppStatusChip chung, mapping pending/delete-pending warning, confirmed success, trạng thái khác neutral; dùng cả lịch sử và gợi ý. Theo đính chính user, tag chờ ở Ai trả cho ai dùng compact20px/chữ10px/fit-content, không kéo dài hết hàng; lịch sử giữ24px tiêu chuẩn. Trạng thái member mobile cũng dùng AppStatusChip giống desktop.
- TripNoteHistoryDialog chỉ hiện tác giả/thời gian/nội dung/ảnh; bỏ heading Bản ban đầu/Phiên bản và baseline notice. Giữ nội dung snapshot ban đầu, không xóa dữ liệu; sort bản sao theo noteVersion desc/time desc, pagination server hiện có vẫn mới→cũ. Backend/schema không thay đổi.
- Editor notes maxWidth xs, textarea không label nổi/padding kép, minHeight40px như composer, nút lưu CheckRounded20px trong vùng chạm44px + tooltip/aria-label thay nút chữ dài. Giữ upload/giữ draft khi lỗi/khóa save và đóng trong lúc lưu/version conflict.
-5tests settlement-notes-ui gồm phân trang cả hai layout/empty/clamp/filter, hành động hủy đúng record, status shared và compact suggestion, thứ tự history/no version labels/denied và edit draft+duplicate guard. TypeScript/scoped ESLint qua; không browser/smoke theo quy tắc project.

## Desktop toàn chiều rộng và Chi tiêu — 26/11/2026

- Theo đính chính user: bỏ collectionPage/max1440 và wrapper căn giữa ở MyTrips/TemplateSection, bỏ max560 ở TemplateNavigation; desktop nội dung và tab lại toàn chiều rộng. Giữ card theo cột và sửa dark mode trước đó.
- Root cause dropdown điểm đến: AppSelectInput compact truyền fullWidth=false cho Autocomplete, renderInput params.fullWidth=false làm TextField bên trong tự co dù root240px. Override fullWidth cho TextField con để dùng đúng chỗ root cấp; giữ combobox refs/slot props, menu/search/onChange. TripFilterBar vẫn giữ nhóm400px desktop (điểm đến khoảng240px, tiền tệ phần còn lại), search linh hoạt.
- ExpenseOverview desktop xl(>=1536) dùng hàng2vùng trong summary card fullwidth: metrics3cột bên trái, donut+legend bên phải với divider/padding; không còn chú giải dài toàn màn hình. Màn nhỏ hơn giữ xếp dọc, bảng chi tiêu fullwidth và mobile giữ cũ. minmax0 + minWidth0 cho metrics, không đổi dữ liệu/tính toán/quyền.
-21tests notes/action-menu/long-press/select-input qua;2tests mới xác nhận TextField fullWidth dù Autocomplete params false và select/clear event contract. TypeScript/scoped ESLint qua. Không browser/smoke theo quy tắc project, chưa xác minh render trên thiết bị.

## Desktop bộ sưu tập và dropdown — 26/11/2026

- TemplateSection và MyTrips dùng collectionPage max1440px/căn giữa, cùng lề tiêu đề/filter/card/phân trang; chỉ các trang bộ sưu tập này, không đổi canvas trip workspace. TemplateNavigation desktop max560px, mobile đầy chiều ngang. Library dùng AppPageHeader chung.
- TemplateLibraryCard dùng theme.vars.palette cho paper/text desktop tránh màu light cứng khi dark mode; p:{xs:0,sm:0} ghi đè padding responsive của AppCard để ảnh phủ đúng card, không viền trắng thừa. Giữ overlay ảnh mobile, save/open và fallback tương phản.
- MyTemplates chuyển danh sách card trải ngang thành Flexbox wrap1/2/3/4cột theo xs/sm/lg/xl, card cùng chiều cao, padding14px desktop/title14px, placeholder ảnh đồng đều; giữ menu sửa/xuất bản lại/gỡ và trạng thái/lượt dùng.
- TripFilterBar nhóm điểm đến+tiền tệ có width400px desktop, không bị ô search ép co; điểm đến240px, search minWidth0; mobile mỗi filter nửa hàng. Không đổi filter/query/actions/API. Scoped ESLint/TypeScript/production build qua; không thêm test CSS tĩnh và không browser/smoke theo quy tắc project. Chưa xác minh hình thức trên thiết bị.

## Giữ avatar ngoài ghi chú — 26/11/2026

- Theo đính chính của user, phục hồi Avatar28px bên ngoài bubble: tác giả khác ở trái, tin mình ở phải, gap8px và align top. Giữ giờ trong góc dưới bubble, tên tác giả, mốc ngày, nhấn giữ và không seen. Mobile maxWidth trừ36px cho avatar+gap để không tràn.
- Scoped ESLint/TypeScript và19tests notes/long-press/action-menu; không browser/smoke.

## Ghi chú dạng bong bóng theo mẫu mới — 26/11/2026

- TripNotes bỏ avatar, tên tác giả nhỏ bên trong bubble, giờ HH:mm + Đã chỉnh sửa ở góc dưới phải. Bong bóng trái/phải theo tác giả, primary/paper theo theme, radius card/detail; giới hạn88% mobile/75% desktop. Mốc ngày dạng Divider chỉ xuất hiện khi ngày thay đổi trong danh sách đã đảo sang cũ→mới, dùng cùng lịch local timestamp như date utils hiện có.
- Không thêm trạng thái gửi/seen/checkmarks; nhãn VI/EN dùng ghi chú thay tin nhắn/trò chuyện. Giữ ảnh, history, permissions, composer, scroll/poll và nhấn giữ. Không backend/schema/API thay đổi.
- TypeScript/scoped ESLint và19tests notes/long-press/action-menu qua, gồm ngày cùng nhóm/chuyển ngày, giờ và giữ vị trí đọc. Không browser/smoke/thiết bị thật theo quy tắc project.

## Layout ghi chú và nhấn giữ tin nhắn — 26/11/2026

- TripNotes tham khảo layout người dùng: thời gian phía trên bong bóng, avatar28px ngoài mép (tin mình bên phải, thành viên khác bên trái), giữ màu ứng dụng. Bỏ menu ba chấm thường trực, dùng một AppActionMenu controlled theo noteId hiện tại; lịch sử/sửa/xóa theo quyền cũ, xóa vẫn xác nhận.
- useLongPress mở sau500ms, hủy khi di chuyển>8px/cuộn/thêm ngón/release/cancel/unmount; không chặn cuộn hay tap ảnh, chặn click phát sinh sau hold. Hỗ trợ chuột phải, Enter/Space/Shift+F10; không chiếm phím ở link ảnh con. Coarse pointer tắt native callout/text selection chỉ trong bubble. Ảnh không draggable.
- AppActionMenu thêm opt-in anchorEl/onClose/hideTrigger, giữ trigger mặc định và chờ mobile overlay Back cleanup trước hành động mở dialog tiếp.19tests gồm notes/BFF, hold/cancel và menu controlled/uncontrolled/mobile ordering; scoped ESLint/TypeScript qua. Không browser/smoke/thiết bị thật.

## Căn giữa hàng soạn tin — 26/11/2026

- TripNoteForm hàng ngang dùng alignItems:center thay flex-end để icon ảnh, ô nhập và gửi cùng tâm dọc; giữ size/gap/vùng bấm và chức năng. Scoped ESLint/TypeScript/diff-check; không thêm test style tĩnh hoặc browser/smoke.

## Composer tin nhắn nhỏ gọn — 26/11/2026

- TripNoteForm composer bỏ nhãn nổi, dùng placeholder ngắn “Tin nhắn” và aria-label; AppTextArea size small, root minHeight40px/padding8×10px, textarea padding0 để tránh cộng padding root+input tạo ô70px. Giữ chữ16px mobile tránh iOS zoom,14px desktop,1–4dòng tự giãn. Chỉ composer áp dụng style nhỏ, editor giữ bố cục cũ.
- Icon ảnh/gửi20px, nút native44px giữ nguyên vùng bấm; gap ngang4px, padding đầu composer8px. Không đổi gửi/ảnh/history/scroll. Scoped ESLint/TypeScript và13notes tests; không thêm test style tĩnh, không browser/smoke/thiết bị thật theo quy tắc hiện tại.

## Tab Ghi chú dạng tin nhắn, ảnh và lịch sử — 26/11/2026

- Thêm /notes vào AppTripWorkspace, AppShell/AppTopBar, tab-section và TripWorkspaceLinks; giữ tripId qua các tab. Tab Ghi chú dùng conversation: tin của mình bên phải, thành viên khác bên trái; thời gian/đã sửa/menu theo mỗi tin. Tin cũ ở trên, tin mới ở dưới; composer luôn ở cuối vùng flex, chỉ log cuộn. AppTabSection/AppPageLoadingProvider opt-in contained riêng /notes, không thay scrolling các trang khác. Bỏ nút refresh ở tiêu đề.
- Gửi văn bản tối đa2000ký tự và/hoặc một ảnh, dùng AppImageUploader/useUploadFile với TRIP_NOTE_IMAGE, JPEG/PNG/WebP tối đa5MB theo uploader/backend chung. Xem ảnh link ngoài, giữ bản nháp + cache pending upload khi gửi lỗi để retry không upload lặp. Editor khóa đóng trong cả upload+save/refetch. API chỉ nhận imageUploadId, không nhận URL hay authorId từ browser.
- Tin mới tự cập nhật20giây khi trang visible và không fetch/mutate, không reload toàn trang. Đọc tin cũ không bị kéo xuống; có nút Tin nhắn mới, tải thêm tin cũ giữ vị trí. Poll dừng khi mất quyền. Không push/WebSocket/reply thread trong bản này.
- Tất cả active members đọc/đăng/xem lịch sử; chỉ tác giả sửa, tác giả hoặc OWNER/VICE xóa. Mỗi lần tạo/sửa lưu snapshot text+ảnh+editor/version/time; giữ ảnh cũ để lịch sử vẫn mở được. Xóa là soft delete, lịch sử không công khai sau xóa; không đưa notes vào template/share/export. Chặn stale update409, giữ draft, không ghi đè phiên bản mới.
- Backend Controller→TripNoteService→JPA repositories. BFF cookie HttpOnly, same-origin mutations, no-store, streaming body cap16KB, allowlist text/version/UUID/removeImage và ID/page validation. React render text thường, không HTML.
- User đã chạy bảng notes đời đầu. Đã bỏ file V18/V19/V20, thay bằng ../trip-budget/tripbudget-core/db/manual/trip_notes_setup.sql (nâng cấp tại chỗ, giữ dữ liệu, chạy lặp được) và trip_notes_reset.sql (tùy chọn xóa TẤT CẢ messages/history, sau đó chạy setup). Không tự áp dụng script mới hoặc restart Core. Cần setup commit trước nạp Core mới vì ddl-auto=validate và enum upload mới. Bản hiện tại từ dữ liệu cũ được lưu baseline; không khôi phục được các lần sửa chưa từng ghi lại.
- Kiểm chứng:13tests frontend/BFF gồm draft/upload retry/membership errors/history/menu/scroll anchoring;14TripNoteServiceTest qua ở bản sao /tmp để không ghi live target/classes. TypeScript/scoped ESLint/production build qua. scripts/test-trip-notes-migration.sh chạy PostgreSQL12 cluster riêng template_test: nâng cấp từ schema cũ, preserve/re-run/baseline/ảnh/revision unique/account+trip cascade/reset+recreate; không DB ứng dụng. Full Core suite trước đó có1lỗi auth có sẵn: UserPasswordTest.googleUserCanLoginByEmailAfterSettingPasswordAndOldPasswordStopsWorkingAfterChange thiếu mock existsByIdAndPasswordAndStatus; không sửa auth trong phạm vi notes. Chưa browser/smoke/thiết bị/Cloudinary thật theo quy tắc project.

## Căn giữa cụm thông tin theo ảnh — 26/11/2026

- User chọn căn giữa theo chiều dọc với ảnh, chữ vẫn căn trái. AppTimelineRow khi có leading+actions dùng header hiển thị24px, controls44px bám đáy và chiếm phần trống phía trên. Card padding dọc24px để vùng bấm/focus vẫn nằm trong card. Vì không còn20px trống nằm trong cụm chữ, Flexbox alignItems:center căn ảnh theo đúng cụm giờ/tên/dòng phụ; gap giữa các dòng vẫn4px.
- Time trigger giữ native44px/visual24px; nút menu đổi từ pseudo-target sang native minHeight44px, đồng chiều cao với drag. Không lồng controls, giữ vùng chọn toàn card, nhãn category dòng phụ, gap giữa card/connector và quyền/API. Card không có actions/leading giữ padding cũ.
- Scoped ESLint/TypeScript và regression plan; không thêm test style tĩnh, không browser/smoke theo quy tắc hiện tại. Chưa xác minh thị giác/thiết bị thật.

## Khoảng cách giờ–tên và category ở dòng phụ — 26/11/2026

- Ảnh user làm rõ gap bị lệch bên trong card: header có drag/menu44px nhưng time pill24px đang ở giữa, cộng khoảng trống10px trước tên. ActivityTimelineCard time trigger nay là ButtonBase thật minHeight44/alignItems:flex-end, pill24px bám đáy; giữ gap4px hiện có đến tên, bằng tên→dòng phụ. Không thu hẹp hit target, không dùng pseudo-target đè lên tên và không đổi bố cục/header riêng.
- Category được thêm đầu chuỗi dòng phụ theo plan.categories VI/EN: “Ăn uống · Địa điểm · Ghi chú”, giữ một dòng ellipsis/title đầy đủ và amount bên phải như trước; compact cũng có category. Không thêm chip/hàng mới; rail icon, full-card selection, menu/time/photo/drag và detail giữ nguyên.
- Gap giữa card/connector giữ bản sửa trước; lần này sửa đúng gap các dòng trong card. Scoped ESLint/TypeScript/regression plan, không thêm test style tĩnh; không browser/smoke theo quy tắc hiện tại, chưa xác nhận hình thức thiết bị thật.

## Gap giữa card và dòng di chuyển — 26/11/2026

- DayTimelineList tính showConnector dùng cho cả render và spacingAfter: có connector thì card không cộng padding đáy8px nữa (connector đã có vùng44px/đệm riêng), khoảng quanh dòng di chuyển cân hơn. Không connector thì hai card cách12px; card cuối0. Rail/geometry/hit area route44px giữ nguyên.
- AppTimelineRow/ActivityTimelineCard có spacingAfter tùy chọn, default1 theo theme để giữ consumers khác như template. Chỉ danh sách ngày áp dụng0/1.5 tùy connector; không sửa shared page padding hoặc gap ngang.
- Chưa thêm lại category title sau yêu cầu revert. Đề xuất nếu cần: chữ nhỏ đầu dòng phụ dưới tên hoạt động, trước địa chỉ; tận dụng dòng hiện có, đổi lại địa chỉ có ít chỗ hơn và đầy đủ trong detail.
- Scoped ESLint/TypeScript/regression plan/diff-check; không thêm test trình bày tĩnh và không browser/smoke theo quy tắc hiện tại. Chưa xác minh kích thước/giao diện thiết bị thật.

## Revert tên danh mục trên card — 26/11/2026

- Theo yêu cầu mới, bỏ AppCategoryChip đầu ActivityTimelineCard và slot headerLabel/hàng header riêng khỏi AppTimelineRow; ảnh và nội dung trở lại hàng ngang, giờ/menu ở đầu cột nội dung như trước khi thêm nhãn. Tên hoạt động vẫn giữ; icon danh mục trên rail và danh mục trong detail/form không đổi.
- Giữ một vùng chọn toàn card, sửa nền bao ngoài, sửa pull-refresh nhiều lần và toàn bộ thay đổi khác. Regression plan/pull, TypeScript/scoped ESLint/diff-check; không browser/smoke theo quy tắc project.

## Sửa bố cục danh mục và kéo tải lại nhiều lần — 26/11/2026

- AppTimelineRow đưa headerLabel/status/actions vào hàng đầu toàn card; body riêng căn ảnh với giờ/tên/địa chỉ từ mép trên. Không để nhãn mới chỉ đẩy cột chữ dài hơn và ảnh căn giữa lệch. Hàng header và body đều dùng lớp pointer-events chung, chỉ một nút phủ card; các controls không bị lặp, nút giờ/menu/upload/drag giữ tương tác riêng.
- usePullToRefresh nhận HTMLElement|null thay RefObject, AppShell dùng callback ref ổn định để theo dõi mainElement thực. Khi vùng main xuất hiện muộn/thay DOM, effect tháo/gắn đúng listeners kể cả cùng pathname. Feedback gắn context node/route/enabled để không hiện trạng thái cũ; không reset state đồng bộ trong effect.
- Callback hỗ trợ void/Promise; finally luôn mở khóa pending và thu indicator, cả resolve/reject/throw. Cleanup/disposed ngăn callback cũ reload hoặc sửa trạng thái sau đổi route/node/unmount. Giữ chặn kéo khi busy, popup, gesture ngang/nhiều ngón/controls. /plan và /export/plan/* vẫn tắt full reload theo yêu cầu trước; chưa tự bật lại.
- tests/pull-to-refresh.test.mjs8tests gồm kéo4lần, lỗi, in-flight, unmount, main xuất hiện muộn/thay node; plan-interactions6tests kiểm tra card vẫn chỉ một vùng chọn và controls chỉ xuất hiện một lần ở header. TypeScript/scoped ESLint/diff-check; không browser/smoke hoặc thiết bị thật theo quy tắc project. Không khẳng định đã xác minh cảm giác kéo bằng thiết bị.

## Tên danh mục ở đầu card hoạt động — 26/11/2026

- ActivityTimelineCard truyền AppCategoryChip vào headerLabel mới của AppTimelineRow, hiển thị ở đầu cột nội dung, trước giờ/tên hoạt động. Dùng bản dịch VI/EN, màu/icon/radius danh mục hiện có; shared card trên lịch trình/home/template nhất quán. Icon danh mục trên rail, ảnh, menu, drag và vùng chọn toàn card giữ nguyên.
- headerLabel chỉ là slot ReactNode tùy chọn, không tạo vùng chọn hoặc handler mới. Không đổi payload/logic/thứ tự lịch trình. Scoped ESLint/TypeScript và regression plan, không thêm test mô phỏng trình bày; không browser/smoke theo quy tắc hiện tại.

## Truy cập điện thoại cùng Wi-Fi — 26/11/2026

- next.config.ts khôi phục allowedDevOrigins:['192.168.68.99'] cho Next dev/HMR; không dùng allowedHosts, wildcard hoặc đổi backend/CORS/cookie guard. Wi-Fi interface hiện192.168.68.99/24; socket Next hiện*:3000, Core*:8866. Browser API dùng /api cùng origin, Core localhost8866 chỉ được Next server gọi.
- Mở http://192.168.68.99:3000 trên điện thoại cùng Wi-Fi. Nếu chạy lại dev: npm run dev -- --hostname 0.0.0.0 --port 3000. Giữ native scripts hiện có; không sửa môi trường hoặc tự dừng/restart tiến trình.
- TypeScript/scoped ESLint/diff-check; kiểm tra read-only network interface/socket. Không browser/smoke/đăng nhập thiết bị thật hoặc sửa firewall. Next tự theo dõi next.config; nếu cấu hình chưa nạp thì khởi động lại dev. Nguồn cấu hình: nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins.

## Toàn card là một vùng chọn — 26/11/2026

- Theo ảnh người dùng, AppTimelineRow bỏ các ButtonBase riêng quanh tên/địa chỉ và click delegation trên wrapper. Chỉ còn một ButtonBase phủ toàn mặt card (sibling với media/nội dung), có aria-label theo title, keyboard native và focus outline theo toàn viền card. Hover cũng nằm trên mặt card.
- Nội dung thường pointer-events:none để thao tác đi tới nút phủ; button/link/input/select/textarea/role-button/contenteditable bật lại pointer-events:auto để giờ/ảnh/menu/drag giữ hành vi riêng. Không lồng button hoặc dùng role-button bao controls. absolute/relative ở đây phục vụ lớp tương tác phủ card, không vá căn lề; radius vẫn kế thừa token card. Không onClick ở ancestor nên portal của menu/picker không mở detail.
- tests/plan-interactions.test.mjs cập nhật kiểm tra một nút card duy nhất, controls là siblings và card read-only không có nút.6tests qua, TypeScript/scoped ESLint/diff-check qua. Không browser/smoke hoặc thiết bị thật theo quy tắc project.

## Nút tải ảnh nhỏ gọn — 26/11/2026

- PlanImageExport: Tải tất cả giữ vị trí ngang summary, primary và callback cũ; nền nút32px, chữ12px, icon16px, padding ngang10px. Tái dùng compactTouchTarget để hit area vượt44px, hàng summary minHeight44 để không ép khoảng cách. Không đổi các nút khác hay logic tải PNG.
- Kiểm chứng scoped ESLint/TypeScript/regression plan/diff-check; không thêm test trình bày tĩnh, không browser/smoke theo quy tắc project.

## Bỏ nền/khung bo ngoài danh sách lịch trình — 26/11/2026

- DayTimelineList đổi AppCard variant transparent bao toàn danh sách thành Box component section dạng Flexbox. Wrapper chỉ bố trí layout, không còn MuiPaper/Card/elevation overlay hay bo góc/nền ngoài trong dark mode. Card từng hoạt động giữ nền/viền/radius và các thao tác; rail/connector/sortable/aria-busy/drag overlay giữ nguyên. Sửa hẹp wrapper, không đổi shared AppCard hoặc theme toàn app.
- Kiểm chứng bằng scoped ESLint/TypeScript/diff-check và regression plan; không thêm test style tĩnh. Không browser/smoke theo quy tắc project; chưa kiểm chứng hình thức trên thiết bị thật.

## Xuất ảnh: chỉ tải tất cả cạnh số ảnh — 26/11/2026

- PlanImageExport bỏ toàn bộ nút tải ảnh từng ngày; giữ preview và logic downloadAll. Nút Tải tất cả dùng AppButton primary small/minHeight44 ở bên phải, cùng hàng Flexbox với summary đếm ảnh. AppBackHeader chỉ giữ back/tiêu đề. Summary co và wrap, nút không co; không thêm menu hay hành động khác. Loading/error/empty giữ back và chỉ hiện tải khi có ảnh như trước.
- Chỉnh bố cục hẹp; chạy regression plan, scoped ESLint/TypeScript/diff-check, không thêm test mô phỏng style. Không browser/smoke/thiết bị thật theo quy tắc project.

## Lịch trình: xem chi tiết, quay lại xuất ảnh, chọn loại hành lý — 26/11/2026

- DayTimelineList nhận onViewActivity từ PlanOverview; bấm card mở ActivityDetailDialog chỉ đọc với tên đầy đủ, danh mục/trạng thái, ảnh, thời gian, địa chỉ, dự kiến/đã chi và ghi chú. Chỉnh sửa chỉ khi canWrite, đóng chi tiết rồi mở form cũ. Detail lấy hoạt động hiện hành trong dayActivities, đóng khi đổi trip/day. Menu/time/upload/drag giữ thao tác riêng.
- Shared AppTimelineRow mở onSelect khi bấm nền/phần media không có control; nội dung ButtonBase vẫn dùng bàn phím. Bỏ qua defaultPrevented, interactive elements và sự kiện từ portal bên ngoài card để menu/picker không vô tình mở detail. Không lồng button; giữ selection của template/home hiện có.
- PlanImageExport dùng AppBackHeader/backHref /plan?tripId=<encoded>; cả loading/error/empty đều có back. AppLoadingState local giữ back trong khi render ảnh, download vẫn như trước.
- AddChecklistForm không còn mặc định DOCUMENTS: chọn phân loại trước mới hiện input+nút thêm. Guard category/title/busy, trim title; sau thêm giữ phân loại để nhập liên tiếp. VI/EN có lựa chọn rỗng rõ nghĩa.
- AddActivityForm mặc định mở Accordion chứa giờ/chi phí/ghi chú/ảnh; vẫn thu gọn được. Không đổi trường bắt buộc, payload, upload hoặc API.
- Tắt pull-to-reload trên /plan và /export/plan/* bằng enabled của usePullToRefresh, hủy cả timer/listener khi disabled. TripContext focus/online/visible ở các route này chỉ refreshTripList để kiểm tra quyền, gồm selected trip ngoài100mục; không tăng tripsVersion/phát tín hiệu invalidation khiến lịch trình tải lại. Refetch do mutation/tải thêm/retry và refresh ở các trang khác giữ nguyên. Đổi lại dữ liệu hoạt động từ người khác không tự tải lại chỉ vì đổi tab; cần mở lại/retry/đồng bộ do thao tác hiện có.
- Kiểm chứng: tests/plan-interactions.test.mjs6tests, pull-to-refresh5 và settlement4 =15tests qua; scoped ESLint, TypeScript, diff-check qua. Hook/component/DOM/timer được mock; chưa browser/smoke hoặc kiểm chứng trên thiết bị theo quy tắc project. Không đổi backend/schema/dependency hoặc restart.

## Căn đầu hàng lịch sử khoản trả mobile — 26/11/2026

- Theo ảnh người dùng và yêu cầu thử áp dụng: SettlementHistoryTable mobile override rowStyles.row bằng alignItems:flex-start và minHeight0. Avatar bám đầu dòng tên/số tiền, ngày và method cùng hàng thứ2, status giữ dòng3 bên phải. Hàng cao theo nội dung + padding hiện có thay minHeight84 cũ; tên/tiền dài vẫn wrap. Chỉ override hàng history, không thay shared geometry của member balances/suggestions hoặc bảng desktop.
- Đây là tinh chỉnh trình bày; giữ quyền, trạng thái và hành động. Không thêm test bố cục tĩnh; chạy regression settlement, scoped ESLint/TypeScript/diff-check. Không browser/smoke theo quy tắc hiện tại; cần người dùng đánh giá hình thức trên màn thật.

## Nhãn trạng thái khoản trả bên phải — 26/11/2026

- Lịch sử Chia tiền trên mobile: chuyển statusChip (Đã hủy/Đã xác nhận/Chờ xác nhận/...) từ cạnh tên sang Stack bên phải, thứ tự số tiền → phương thức → trạng thái, căn phải. Giữ màu/nhãn hiện có, maxWidth100%, tên/ngày/ghi chú, bố cục bảng desktop và quyền/hành động. Đây là đổi vị trí nhãn, không chuyển nút thao tác hay sửa nghiệp vụ.
- Scoped ESLint, tests/settlement.test.mjs4tests và diff-check qua. TypeScript bị lỗi có sẵn tại next.config.ts:11: allowedHosts không thuộc NextConfig; giữ chỉnh sửa config hiện có của người dùng. Không thêm test mô phỏng bố cục tĩnh. Không browser/smoke theo quy tắc project; chưa xác minh hình thức trên thiết bị.

## Kéo xuống đầu trang để tải lại — 26/11/2026

- AppShell gắn usePullToRefresh vào vùng main-content đang cuộn, dùng chung cho các trang có shell (cả thư viện guest); auth/public không có shell giữ hành vi riêng. Một ngón bắt đầu ở scrollTop0, vuốt xuống đủ64px hiển thị (khoảng140px ngón tay sau resistance/slop) rồi thả mới gọi window.location.reload sau180ms cho loading kịp vẽ. Chưa đủ ngưỡng thu lại, khóa lặp khi đang reload; đổi pathname/unmount gỡ listeners và hủy timer.
- AppPullToRefreshIndicator nằm trong flex flow dưới top bar/device hint, không che navigation: mũi tên đổi hướng + nhãn Kéo xuống/Thả để tải lại, sau thả dùng AppLoadingIndicator hiện có. VI/EN, role status, reduced-motion. Touchmove passivefalse, chặn native overscroll từ lần vuốt xuống đầu tiên để tránh browser giành gesture; không chiếm vuốt ngang/lên/multi-touch.
- Bỏ qua form/input/button/link/contenteditable/slider/draggable, data-pull-refresh-ignore, MapLibre, vùng cuộn dọc lồng; không khởi động khi dialog/menu mở hoặc main aria-busy. Tải lại toàn trang đảm bảo dữ liệu client được nạp lại, đổi lại reset trạng thái xem/draft ngoài các vùng được bảo vệ; không chỉ router.refresh vì không tự refetch các hook client.
- tests/pull-to-refresh.test.mjs4tests chạy hook thật với touch events, DOM/React/timers giả: ngưỡng/thả/chặn lặp/gesture hủy/controls/nested/modal/loading/cleanup/đổi route. TypeScript/scoped ESLint/diff-check qua. Không browser/smoke theo yêu cầu hiện tại; chưa xác minh cảm giác kéo/overscroll Safari/PWA/thiết bị thật. Không backend/schema/dependency mới.

## Chia tiền: khoản chờ và khoản đã xác nhận — 26/11/2026

- Bỏ chỉ số “Đã trả lại nhau” khỏi MyBalanceCard; API tổng hợp và phép tính số dư giữ nguyên. Khoản đã xác nhận không có thao tác xóa/hủy. Khoản PENDING chỉ người tạo có nút chữ/icon Undo “Hủy ghi nhận”, vùng chạm44px và AppConfirmDialog nêu rõ giữ lịch sử CANCELLED, chưa ảnh hưởng số dư.
- Một người trả → người nhận, cùng currency chỉ có một PENDING, bất kể số tiền/ngày/phương thức/người nhập. Gợi ý vẫn hiện số cần trả kèm Chờ xác nhận, không bấm ghi nhận; form thêm tự do báo và khóa lưu cho cặp đang chờ. Backend409 được báo VI/EN và refetch. Xác nhận/hủy/từ chối xong được ghi nhận tiếp; cặp khác, chiều ngược hoặc tiền tệ khác độc lập.
- Core khóa trip trước check/insert và phản hồi để serialize các request cùng trip; không schema mới. DELETE nay hủy PENDING qua cùng luồng CANCEL và kiểm tra creator/member. DELETE_PENDING cũ chỉ cho người tạo rút yêu cầu để trở lại CONFIRMED; tuyệt đối không duyệt xóa nữa. Không tự sửa dữ liệu cũ.
- Kiểm chứng: tests/settlement.test.mjs4tests chạy helper và form/history/suggestions thực với mock UI/hooks; TypeScript/scoped ESLint. Core SettlementServiceTest9tests, mvn -o clean test. Không browser/smoke, DB ứng dụng, migration/restart; chưa thử đồng thời trên PostgreSQL thật. Khóa theo trip đơn giản nhưng serialize mọi ghi nhận của cùng trip; nhiều khoản trả từng phần phải xác nhận/hủy lần lượt.

## Forgot password — 25/11/2026

- Login's Forgot password link sits beside Remember me and respects login pending. Actual distinct routes: /forgot-password(email+Continue), /forgot-password/verify(OTP+Continue), /forgot-password/reset(new password+confirmation). Shared AuthLayout preserves mascot/preferences; no combined OTP/password page. Provider keeps email/cooldown/verified gate in memory across these pages; hard reload/deep links restart the flow. No OTP/ticket in URL or browser storage.
- Feature usePasswordRecovery calls BFF POST /auth/forgot-password, /auth/verify-reset-code and /auth/reset-password. Same-origin checks, bounded payload allowlists, no-store, public transport excludes auth-refresh interception. Verify BFF hides Core's ticket in a10min HttpOnly/SameSite Strict cookie; final browser payload contains only newPassword. OTP must be verified before password screen. Generic eligible-account message;60s resend countdown. New Core endpoints + SMTP configuration required; no new schema or app restart, real email send or credential change performed.

## Extensible language picker — 25/11/2026, latest

- User approved replacing VI/EN segments with a language picker and explicitly wants flags beside names. Shared AppLanguageSelect uses localeDisplay metadata + configured locales only: flag/native name/selected check. Settings/auth preferences show full selected name; compact toolbar shows flag+code. Desktop AppPopover uses keyboard-enabled MenuList, mobile AppDialog sheet. Selection applies immediately through existing locale cookie PUT/refresh/error toast; reselecting current locale only closes, pending prevents repeat requests. No extra unimplemented languages. Enable a new locale/messages and add its native-name/flag metadata together. Theme options unchanged.

## Simple login/register layout — 25/11/2026

- Latest user request replaces the split illustrated auth hero with shared AuthLayout: one400px column, existing88px welcome mascot above heading/form, paper background and theme/brand tokens. Existing AppBrand/AppPreferencesMenu stay at top; locale/theme options unchanged. Forms keep current email/Google/validation/pending/OTP/resend/returnTo behavior, with48px primary actions. OTP stays top-aligned without mascot/brand and retains back; only one preferences menu per screen. Do not reintroduce LoginBrandPanel into these routes or add nonfunctional Apple/forgot-password actions from the reference.

## Confirm logout — 25/11/2026

- Shared useLogoutPasswordWarning now confirms logout for every account at Settings, sidebar and policy gate. Password accounts get a short Cancel/Sign out dialog; Google-only accounts retain the existing password-setup/explicit logout choice. Merely opening/canceling never calls logout; busy guards remain. No logout API changes.

## External itinerary directions — 25/11/2026, latest user request

- User explicitly re-enabled Google Maps directions for ActivityDistanceConnector. Distance/duration row is an external anchor with a small OpenInNew icon, VI/EN tooltip and route-specific accessible label; opens the exact two stored locations using encoded Maps URLs api=1 in a new tab. Missing either location remains a noninteractive group. Vietmap continues supplying in-app map/distance data; this supersedes older no-Google-link notes only for this connector.

## Settings: permanent account deletion and compact preferences — 25/11/2026

- Security is the final settings group before logout; password plus Delete account, opening a separate dialog. User explicitly chose permanent deletion of all account data. Latest user instruction: short shared AppConfirmDialog only, Cancel/Agree to delete; no email/password/DELETE inputs or recent-login gate. Authenticated owner sends confirmed:true. Copy briefly states permanent account/related-data deletion. BFF DELETE /users/me is authenticated, same-origin, bounded payload; drops userId/unknown fields and clears HttpOnly access/refresh cookies only after Core success. Full navigation to login drops in-memory account data. No actual account deletion performed during development.
- Core V17__account_deletion_cleanup.sql required before deploying deletion feature; V16 still required. Hosted media deletion is queued transactionally and retried; do not claim synchronous Cloudinary/CDN removal. No application migration/restart without explicit authorization.
- Settings groups use20px gap,12px bottom padding,52px preference rows and40px avatar via opt-in compact props. Compact labels15px balance36–38px visible controls with44px touch targets. Settings theme is an88×44px navy/sky sun/moon switch, accessible role/checked, reduced-motion support; no System option. Legacy saved system preference resolves using systemMode until next toggle. Locale uses compact VI/EN100×44px segmented control,44px hit targets; existing locale flow/API unchanged. SVG is code-native decoration, not a copy of the reference.

## Metadata phiên đăng nhập — 25/11/2026

- Login/Google/verify-OTP BFF use base/api/server/session-client.ts to forward original bounded User-Agent and WEB/PWA display hints to Core history. Browser ADMIN hints are replaced with WEB; no browser authorization/IP/proxy headers are forwarded by this helper. PWA can report x-vivu-client:PWA; this is display metadata, never an authorization source.
- Session-history UI in customer web/PWA is deferred; Core provides owner-only GET /auth/sessions and DELETE /auth/sessions/{sid}. Future BFF must keep HttpOnly auth, same-origin mutation guard, no-store responses and clear local cookies when revoking the current session. Do not expose refresh/access tokens/hashes via session-history DTOs. Core V16 migration is required before deploying the new auth backend; do not restart/migrate the application automatically.

## Kéo thả hoạt động trong ngày — 25/11/2026

- DayTimelineList dùng dnd-kit với tay kéo44px (touch-action:none chỉ trên tay kéo), PointerSensor8px và KeyboardSensor; hướng dẫn/thông báo VI/EN. Read-only không có tay kéo, đang lưu khóa kéo tiếp, Escape/drop ngoài hủy. Card đổi vị trí tạm thời; lỗi khôi phục dữ liệu server và toast lỗi. Không kéo qua ngày hoặc tự đổi giờ.
- PlanOverview tải đủ các trang trong ngày trước khi gửi API reorder hiện có; kiểm tra trip/day/quyền còn hiện hành sau khi await, không gửi order của ngày cũ sang ngày mới. Lưu xong refetch danh sách/overview; map và khoảng cách dùng thứ tự mới. Tách thông báo lưu thứ tự khỏi tối ưu tuyến.
- Core cần nạp code mới: repository phân trang/toàn bộ và PlanDayEntity.activities ưu tiên orderIndex trước startTime để reload giữ thứ tự đã kéo. Không có migration hay cập nhật hàng loạt giờ/dữ liệu cũ. API vẫn kiểm tra active member và tập ID đầy đủ, khóa ngày như trước.
- Kiểm chứng: tests/activity-order.test.mjs và day-timeline-reorder.test.mjs (headless handlers, không khẳng định đã thử thao tác trên thiết bị), scoped ESLint/TypeScript/build. Core có PlanActivityOrderPersistenceTest opt-in qua TEMPLATE_TEST_DB_*; chỉ localhost/template_test trống, driver phải tạo DB mới và chỉ xóa DB do chính lượt chạy tạo. Không browser/smoke hoặc restart Core tự động.

## Gỡ API ảnh Wikimedia — 25/11/2026

- Theo yêu cầu người dùng, đã gỡ toàn bộ thử nghiệm API ảnh Wikipedia/Wikidata/Commons, endpoint place-image, service/cache/hook/component/tests và bản dịch chỉ dùng cho thử nghiệm. Điểm gợi ý dùng ảnh local đã có hoặc DEFAULT_TRAVEL_IMAGE; Vietmap search/discovery và tài sản ảnh local giữ nguyên. Không tự tích hợp lại Wikimedia runtime. Cache thử nghiệm cũ để tự hết TTL, không xóa Redis ứng dụng.

## Autocomplete theo điểm đến của trip — 23/11/2026, mới nhất

- usePlacesSearch có destination trong query params/queryKey. AddActivityForm truyền destination, EditActivityDialog/Form nhận từ activeTrip qua PlanOverview; LocationAutocompleteInput truyền context cho hook. BFF forward destination cho cả /maps/places và /maps/discovery, auth/origin giữ nguyên.
- Core dùng bộ geocode chung cho search/discovery/map/matrix và namespace cache mới, không chỉ xử lý một địa danh; cache tọa độ sai cũ là nguyên nhân gợi ý vẫn ra TP.HCM cũ dù restart. Không đổi destination đã lưu hoặc tự sửa trip/user data.
- tests/vietmap-only6 + trip-place-suggestions10 =16tests qua, gồm truyền context BFF/hook/đổi trip đổi queryKey. TypeScript/scoped ESLint/build qua; live Core service+Redis đã thử Bãi Sau/Mỹ Khê/Văn Miếu. Không browser/smoke.

## Ẩn gợi ý rỗng trên Home — 23/11/2026

- TripPlaceSuggestions return null sau tất cả hooks khi suggestions rỗng, không loading và không error; ẩn cả heading/vùng trống thay AppEmptyState. Vẫn giữ loading, lỗi/retry và các điểm biên tập có sẵn. TypeScript/scoped ESLint và regression gợi ý; không browser/smoke.

## Gợi ý đúng khu vực, địa chỉ và ảnh mặc định — 23/11/2026, mới nhất

- Đã xác nhận read-only trip Quảng trường Bãi Sau có status COMPLETED. Home trước đó tự ẩn nút thêm cho COMPLETED, khác Plan/API. TripPlaceSuggestions nay dùng canWrite và trip chưa DELETED, cho phép thành viên có quyền thêm vào trip hoàn thành như màn Lịch trình; không đổi status/dữ liệu trip. Home gọi VISIT (tham quan), không SIGHTSEEING (giải trí/rạp phim); form prefill VISIT.
- getPlaceAddress chỉ trả tên đường (bỏ số nhà) hoặc phường/xã, không ghép thêm tỉnh/tp/quốc gia. Xử lý Vietmap nối tên điểm+đường không có dấu phẩy. Giữ full provider address khi lưu hoạt động; thiếu địa chỉ thì ẩn. Không suy city từ suffix để lấy curated HCMC khi điểm đến là một POI ở Vũng Tàu.
- Ảnh minh họa chung public/images/travel-default.webp (1600×900, khoảng118KB), tạo bằng imagegen navy/sky/gold; prompt gốc tại docs/assets/travel-default.prompt.txt. DEFAULT_TRAVEL_IMAGE ở base/constants/media.ts dùng cho gợi ý thiếu ảnh và getTripCoverUrl; ActiveTripBanner/card/table/switcher dùng cùng helper, ưu tiên ảnh upload. Không lưu fallback thành coverUrl, bỏ fallback ảnh Phú Quốc sai nơi. Không thay empty uploader.
- tests/trip-place-suggestions.test.mjs10tests qua: thêm vào COMPLETED theo quyền, VISIT, đường/phường, fallback ảnh và ảnh upload. TypeScript/scoped ESLint qua. Core đã sửa tâm discovery, đổi cache v3; provider live trả28gợi ý quanh Bãi Sau. Không browser/smoke hoặc ghi DB ứng dụng.

## Bản đồ chỉ Vietmap — 23/11/2026, quyết định mới nhất

- Theo user bỏ OSM: MapsSource chỉ vietmap; bỏ tile/iframe OSM và Google Maps embed. AppInteractiveMap thiếu tile key/tải lỗi báo unavailable+retry, không chuyển nhà cung cấp. AppLocationMap geocode qua useMapLocation/Core rồi dùng cùng bản đồ Vietmap; giữ loading/empty/retry. MapLibre chỉ là renderer.
- Bỏ link mở chỉ đường Google Maps ở PlanMapPanel/ActivityDistanceConnector và URL helpers; connector giữ thông tin khoảng cách/thời gian dạng nhóm text, không giả nút bấm. Không thay Google login/Gemini/Cloudinary. Nội dung nhà cung cấp/chính sách và ghi chú tối ưu VI/EN chỉ nói Vietmap cho bản đồ.
- Core đã bỏ Photon/OSRM, namespace cache mới không đọc kết quả cũ. Web tile key local đã có, VIETMAP_API_KEY server local còn trống (cần user tự cấu hình). .env.example ghi rõ hai loại key, không copy public key sang backend.
- tests/vietmap-only.test.mjs4tests kiểm tra thiếu tile key, key403 không đổi provider, tileURLVM và detail/retry; trip-place-suggestions9tests qua sau đổi fixture VM, TypeScript/scoped ESLint. Không browser/smoke/provider thật; giữ các chỉnh sửa UI/auth/email trước đó.

## Màn nhập OTP tách ô — 23/11/2026

- Người dùng chọn layout ảnh2: back riêng phía trên, tiêu đề và email dạng text, bỏ khung email/icon và brand mobile ở bướcOTP. Nội dung mobile căn trên thay căn giữa dọc; panel đăng ký/brand desktop giữ nguyên. Màu/gradient/radius theo theme hiện có, không dùng màu cam mẫu.
- OtpCodeInput dùng6AppTextField, controlled otp string giữ khoảng trống nội bộ khi xóa ô giữa để không dồn số. Hỗ trợ auto-next, select-on-focus, Backspace/Delete/Arrow, paste6số/autofill one-time-code từ bất kỳ ô nào, giữ số0đầu; aria-label từng ô VI/EN. Nút xác nhận chỉ bật khi /^\d{6}$/ và không busy.
- Giữ API/TTL5phút/resend60giây theo timestamp, clear/focus sau resend, back giữ thông tin đăng ký và pending guards. Không đổi email template/backend trong lượt này. tests/otp-code-input.test.mjs4tests tương tác qua, TypeScript/scoped ESLint; không browser/smoke theo chỉ dẫn.

## Địa chỉ ngắn và card lịch trình nhỏ — 23/11/2026, mới nhất

- TripPlaceSuggestions dùng getPlaceAddress bỏ tên địa danh/thành phố/quốc gia khỏi caption, ưu tiên đường/khu vực thật từ maps; merge địa chỉ provider vào điểm biên tập khi khớp tên (giữ ảnh/ID). Dinh Độc Lập có đường Nam Kỳ Khởi Nghĩa, Chợ Bến Thành đường Lê Lợi; thiếu địa chỉ thì ẩn caption, không tự điền tên đường. Full location vẫn có tên nơi/city khi lưu activity.
- TemplateCard compact giảm minHeight200→176px, padding10px/gap4px, tên14px tối đa2dòng dành chiều cao đều, địa điểm12px1dòng ellipsis. Giữ header số ngày nowrap và bookmark28px/icon17/vùng bấm44px để không tái lỗi xuống dòng nhãn ngày.
- tests/trip-place-suggestions.test.mjs9tests, gồm caption/merge địa chỉ/alias/thiếu địa chỉ; TypeScript/scoped ESLint. Không browser/smoke theo quy tắc project.

## Tránh vỡ thẻ Lịch trình nổi bật — 23/11/2026

- Thẻ compact152px trước đây có header padding20px + bookmark44px làm nhãn số ngày co/xuống dòng. TemplateCard compact dùng header padding4px/gap4px, nhãn nowrap/flexShrink0 và save wrapper không co; TemplateSaveButton có compact opt-in để icon17px/khung28px, vùng bấm44px giữ nguyên.
- Thẻ compact minHeight200px, tên14px giữ2dòng và địa điểm12px giữ2dòng, dành chiều cao tương ứng để các hàng giữa các thẻ thẳng nhau; số hoạt động1dòng. Giữ nền ảnh/card/open/save, width hàng ngang và bố cục full-size. TypeScript/scoped ESLint; không browser/smoke theo quy tắc project.

## Thu gọn nút và mở rộng điểm đến — 23/11/2026, mới nhất

- TripPlaceSuggestions: nút+ / check hiển thị28px/icon17, nền nút ngoài trong suốt44px để giữ vùng bấm. Bỏ hẳn link Nguồn ảnh theo yêu cầu; giữ credits.html và metadata ảnh, bổ sung tác giả/license cho ảnh địa danh tái dùng.
- place-suggestions.ts có31 địa điểm cho6điểm đến phổ biến (TP.HCM6; Hà Nội/Đà Nẵng/Đà Lạt/Hội An/Phú Quốc mỗi nơi5), khớp alias chính xác; merge API maps/dedupe tối đa12. Chỉ dùng ảnh local đúng địa danh, mục chưa có ảnh giữ placeholder.
- TemplateLibrary compact bỏ khung/padding ngoài, giữ TemplateCard ảnh nền và chức năng save/open. Hàng cuộn ngang mọi breakpoint, width152px mobile/192px desktop và gap giống Điểm đến, lấy6lịch trình thay3. Full library không đổi. Ngân sách giữ vị trí cũ.
- tests/trip-place-suggestions.test.mjs8tests qua, gồm6điểm đến/alias/31mục/giới hạn12/flow thêm và quyền. Không browser/smoke/liveDB/maps thật.

## Thẻ ảnh gợi ý Trang chủ — 23/11/2026

- Theo ảnh tham khảo: TripPlaceSuggestions bỏ khung ngoài, thẻ ngang152px mobile/192px desktop, ảnh4:3 theo radius card, tên/địa chỉ tối đa2dòng phía dưới. Giữ vị trí sau Ngân sách và nguyên luồng chọn ngày/form/lưu. Nút+ góc ảnh dùng flex flow, không bookmark vì thao tác là thêm vào lịch trình; checked khi đã thêm, nhãn/tooltip đầy đủ và hit44px.
- Hai ảnh thật Dinh Độc Lập/Chợ Bến Thành lưu public/places; nguồn/tác giả/license và crop được ghi tại credits.html, liên kết Nguồn ảnh mở tab mới. Nơi chưa có ảnh dùng placeholder, không gán ảnh thành phố sai địa danh. Không thêm sao/lượt đánh giá hoặc mục đặc sản khi chưa có dữ liệu.
- Tests gợi ý7tests và scoped ESLint; giữ chỉ dẫn không browser/smoke. Không thay API/backend/schema.

## Gợi ý địa điểm trên Trang chủ — 23/11/2026

- Giữ Ngân sách ở vị trí cũ sau preview lịch trình; TripPlaceSuggestions mới nằm sau Ngân sách, trước thư viện mẫu. Khám phá giữ nguyên. Home library đổi tên Lịch trình nổi bật/Featured itineraries, TemplateCard compact giảm chiều cao260→176px.
- Gợi ý dùng maps/discovery SIGHTSEEING theo destination đang chọn; TP.HCM có hai điểm biên tập Dinh Độc Lập/Chợ Bến Thành. Merge/dedupe tối đa6 mục, không giả ảnh địa điểm hay thứ hạng. Nơi khác phụ thuộc API maps hiện có; alias thành phố khớp chính xác, không substring quận/resort.
- Chọn điểm → chọn ngày → AddActivityDialog/Form nhận initialValues → API tạo hoạt động hiện có. Giữ form mặc định, draft protection, pending/error và quyền canWrite; chỉ cho thêm khi DRAFT/IN_PROGRESS và plan tải xong. Đã thêm nhận diện theo tên/địa điểm, cập nhật từ server; lưu xong refetch và tải lại preview Home.
- tests/trip-place-suggestions.test.mjs7 tests qua với transport/UI hooks giả lập, TypeScript/scoped ESLint/production build qua. Không browser/smoke/API maps thật/live DB; chưa xác minh hình thức trên thiết bị. Không thay backend/schema.

## Sửa click Đặt mật khẩu trong popup logout — 20/11/2026

- Nguyên nhân xác nhận từ source: AppDialog.onClickCapture chặn mọi data-dialog-action=cancel và gọi requestClose trước onClick, nên onCancel của AppConfirmDialog không chạy. AppConfirmDialog khi có onCancel riêng dùng marker secondary; khi không có vẫn cancel để giữ cơ chế đóng/protectChanges của các popup cũ. Không bỏ capture toàn cục.
- tests/password-settings.test.mjs12 pass, có kiểm tra nối hook logout → AppConfirmDialog thật → AppDialog thật/capture → button onClick → PasswordDialog.open=true, không logout. Scoped ESLint/TypeScript; không browser/smoke.

## Popup xác nhận và pending login — 20/11/2026, mới nhất

- Popup logout thiếu mật khẩu dùng AppConfirmDialog/mood warning, title + body chính + description phụ rõ ràng. AppConfirmDialog có onCancel optional, default vẫn onClose; nút Đặt mật khẩu gọi onCancel riêng để đóng warning và mở PasswordDialog ngay, không route Settings/logout. Dismiss chỉ đóng warning. Policy gate giữ Quay lại thay setup.
- Login khóa input email/password, eye toggle, remember checkbox, submit, Google và link đăng ký khi email/Google pending. Guard ref chặn submit trùng; giữ khóa sau success tới navigation, giải phóng sau error. GoogleAuthButton nhận disabled/onPendingChange, theo dõi cả popup OAuth và API exchange, chặn click trùng; provider error/popup closed/request throw mở khóa. Không log Google token.
- Tests auth-login-pending4 + auth-registration5 + password-settings11 =20 pass, scoped ESLint/TypeScript. Chưa browser/smoke/OAuth thật; không đổi API/backend.

## Popup nhắc mật khẩu khi đăng xuất — 20/11/2026

- useLogoutPasswordWarning dùng chung Settings/SidebarUser/PolicyAcceptanceDialog; khi UserContext.hasPassword=false, mở AppConfirmDialog theo mẫu mascot/title/body/description của project, giải thích Google vẫn đăng nhập được, có Đặt mật khẩu (mở PasswordDialog) / Vẫn đăng xuất (gọi flow logout cũ). Đóng popup không logout. Có mật khẩu thì logout trực tiếp; pending chặn thao tác trùng. Không ép đặt mật khẩu, không thêm API/backend.
- Trên policy gate chưa chấp nhận chính sách, không mở PasswordDialog vì API bị policy chặn; chỉ Quay lại hoặc Vẫn đăng xuất, vẫn giữ luồng decline/error hiện có. UI không chèn thông báo vào form/layout. VI/EN và tests password-settings.test.mjs gồm warning/dismiss/setup/explicit logout/pending/policy.

## Email đã đăng ký — 20/11/2026

- Register nhận409 từ registerMutation: mở AppConfirmDialog theo yêu cầu mới nhất, không chèn Alert vào form. Bản VI/EN “Email này đã có tài khoản. Vui lòng đăng nhập.”, nút Đăng nhập chuyển /login, Dùng email khác/đóng xóa lỗi để sửa email. Không dùng raw error toast cho409; giữ form, không chuyển OTP/tự điều hướng. Google vẫn hiển thị. Backend giữ account ACTIVE conflict409; INACTIVE vẫn cho hoàn tất OTP theo luồng cũ.
- auth-registration.test.mjs5 pass, scoped lint/TypeScript; không browser/smoke.

## Header chưa có trip — 20/11/2026

- AppTripBar khi không activeTrip, không loading và không lỗi: thay CTA Tạo chuyến đi bằng lời chào lấy đúng chữ đầu tiên của tên user sau trim/tách whitespace (Nguyễn Văn An → Chào, Nguyễn), fallback Chào mừng đến Vi Vu, VI/EN; một dòng noWrap/title đầy đủ giữ header gọn. Loading/lỗi vẫn qua AppTripSwitcher để giữ spinner/retry, trip có sẵn giữ switcher/members/share. Không thay chức năng tạo trip trên Home/My trips, không thêm request.
- Scoped ESLint/TypeScript và trip-switcher-refresh regressions; không browser/smoke.

## Cài đặt mật khẩu — 20/11/2026, mới nhất

- Settings có section Bảo mật chứa Đặt/Đổi mật khẩu; section Nhận thông báo đổi tên Hệ thống. Account và Ứng dụng giữ nguyên. Description ngắn: “Thêm cách đăng nhập bằng email.” / “Cập nhật mật khẩu Vi Vu.”, có bản EN.
- UserProfile.hasPassword từ Core: false ẩn hoàn toàn input mật khẩu hiện tại, chỉ có mật khẩu mới/xác nhận; true cần mật khẩu hiện tại. Google vẫn dùng bình thường. PasswordDialog dùng shared AppDialog/AppTextField/AppButton/AppToast; chỉ giữ input khi mở, clear sau lưu, khóa đóng/submit khi pending, cập nhật UserContext từ response.
- PATCH /api/users/me/password yêu cầu cookie + hasSameRequestOrigin, chỉ forward currentPassword/newPassword; không gửi userId, không log secret. Minimum8ký tự/max72UTF8bytes để tránh bcrypt truncation. Lỗi422 current password,409 reused password. Cần triển khai/restart Core để có hasPassword và endpoint; không migration.
- Tests password-settings.test.mjs6 + auth-registration4, scoped ESLint/TypeScript; Core clean test27 (10test mật khẩu gồm bcrypt thật/login trước-sau). Không browser/smoke/liveDB. Backend runtime là Core, không sửa identity Nest đang được user chỉnh.

## Đăng ký OTP và giao diện auth — 20/11/2026, quyết định mới nhất

- Giữ form email/mật khẩu và Google; mở lại link tạo tài khoản trên Login. Register dùng chung LoginBrandPanel, menu preferences chỉ một chỗ mỗi breakpoint; bước OTP mobile có brand/menu riêng. Theo yêu cầu cuối, không có thanh progress/bước quy trình.
- Màn OTP dùng AppBackHeader/AppCard/AppTextField/AppButton, hiển thị đầy đủ email, mã 6 số hỗ trợ paste/autofill, mã hết hạn 5 phút, gửi lại sau 60 giây theo timestamp để đồng bộ khi focus/tab visible, giữ thông tin khi quay lại. UI chặn thao tác trùng lúc pending. VI/EN đồng bộ; 503 gửi mail và 401 OTP có thông báo phù hợp.
- Core chỉ kích hoạt sau verify; SMTP thiếu/lỗi trả 503 và xóa mã chưa gửi, không log mã. Google cùng email dùng lại tài khoản/ID có sẵn. Giữ API login/register/verify/resend; không có thay đổi Google-only/410 còn lại.
- Popup preferences rộng tối đa360px theo viewport, nền paper đặc, hàng có divider; bỏ bộ điều khiển trùng trên form. Tests auth-registration.test.mjs (4), Core clean test (17), scoped ESLint/TypeScript. Không browser/smoke/gửi SMTP thật.

## Mở bộ chọn trip không tải lại Trang chủ — 20/11/2026

- AppTripSwitcher khi mở dùng TripContext.refreshTripList: tải lại danh sách và kiểm tra detail nếu trip đang chọn nằm ngoài 100 mục đầu. Không tăng tripsVersion hoặc phát sự kiện mutation, nên query lịch trình trên Home giữ nguyên và không bật loading chỉ vì mở bộ chọn.
- refetchTrips vẫn giữ invalidation/subscriber cho tạo/sửa/xóa và các lượt refresh nghiệp vụ hiện có. Recovery mất quyền 403/404 vẫn dùng cùng selectedDetail và luồng fallback hiện tại.
- tests/trip-switcher-refresh.test.mjs kiểm tra click header, plan query key, kiểm tra quyền ngoài danh sách, fallback và sự kiện created/updated/deleted/general. Bỏ browser/smoke theo quy tắc project.

## Nội dung notification đầy đủ — 20/11/2026

- Theo phản hồi mới, câu thông báo xuống dòng đầy đủ, không noWrap/ellipsis hay giới hạn số dòng. Hàng tự tăng chiều cao, giữ font13/lineHeight1.45 và thời gian phía dưới; overflowWrap:anywhere cho tên dài. Quy tắc này thay yêu cầu một dòng ở ghi chú 19/11 để hành động cuối câu không bị cắt.

## Alert khi có thông báo mới — 20/11/2026

- Theo yêu cầu mới, alert trong ứng dụng hiển thị “Có thông báo mới” khi nhận push hoặc phát hiện mục inbox mới, kể cả khi chưa bật push hệ điều hành. Dùng AppToast, tự ẩn; mỗi đợt mới khởi động lại thời gian hiển thị.
- useNotificationAlerts lấy snapshot 20 mục gần nhất, lần tải đầu làm mốc im lặng. Tracker theo ID và thời điểm dùng chung cho push/polling để tránh báo trùng, không suy ra thông báo mới chỉ từ số chưa đọc. Tracker tách theo account session.
- Polling khi tab visible: 30–35 giây khi push chưa kết nối/bị lỗi/tắt; giữ 3–3,5 phút khi push kết nối. Refresh trip dự phòng giữ nhịp tối thiểu 3 phút. Focus/online/visible vẫn refresh. Không cam kết tức thời khi thiếu FCM.
- Tests: tests/notification-arrivals.test.mjs; chưa browser/smoke/FCM thiết bị thật.

> Copy the entire contents of this file into Codex when starting or continuing work on the Trip Plan project.

## Popup bật thông báo lần đầu và màu icon — 19/11/2026, mới nhất

- NotificationSettings bỏ color=primary trên icon chuông, kế thừa text.primary của AppPreferenceRow như các mục Settings khác; chuông header vẫn primary theo yêu cầu cũ.
- NotificationOptInPrompt đặt trong NotificationSession sau khi có preferences: popup AppConfirmDialog một lần/tài khoản/trình duyệt. Chỉ môi trường secure + Firebase messaging hỗ trợ + permission chưa denied + pushEnabled=false. Ghi nhớ đã hiện bằng localStorage key vivu:notification-prompt:v1:<accountKey>, fallback memory khi storage chặn. Để sau/đóng/từ chối native thì không hỏi lại; vẫn có switch Cài đặt. Đã bật hoặc unsupported/denied thì không hiện.
- useEnableNotifications dùng chung prompt và Settings: chỉ requestPermission trong click trước async SDK check, granted mới PUT global pushEnabled/locale, refresh preferences rồi reconnect FCM. Abort khi unmount tránh ghi preference sau logout/account change. Prompt không tự xin quyền native khi mount. Giữ inbox/unread khi không bật push. Không BE/schema change.
- tests/notification-opt-in.test.mjs + notification regressions, TypeScript/scoped lint/build; chưa browser/smoke/native permission/FCM thiết bị thật. docs/notification-opt-in.vi.md.

## Tự chuyển trip khi mất quyền — 19/11/2026, mới nhất

- AppTripSwitcher mở popover thì refetchTrips để dữ liệu header/context khớp kết quả tìm kiếm mới; khi activeTrip đổi thì đóng popover cũ. NotificationSession refetch trip khi nhận FCM và ở lượt polling dự phòng; TripProvider refresh khi focus/online/visible (gộp focus+visibility trong cùng tick). Chưa có push thì không cam kết phát hiện tức thời.
- TripContext đợi danh sách tải xong và detail xác nhận403/404: fallback trip IN_PROGRESS hoặc trip đầu như thứ tự hiện tại, persist selection mới, đóng sheet thành viên, đợi overlay history rồi router.replace /plan?tripId=mới. Hết trip thì selectTrip(null) xóa sessionStorage/memory selection và replace /overview để hiện banner. Không tái dùng dayId từ trip cũ. Không redirect chỉ vì network/5xx/401 hoặc danh sách còn đang tải; detail vẫn kiểm tra trip ngoài100mục trước fallback.
- useSelectedTrip hỗ trợ null để xóa lựa chọn đúng theo tài khoản. 20 Node tests empty-trip-home/my-trips-loading/notification, TypeScript/scoped lint/build; không browser/smoke. docs/trip-access-recovery.vi.md.

## Lời mời cần người nhận đồng ý — 19/11/2026, mới nhất

- Chủ/phó mời và initialMembers khi tạo trip đều INVITED + NotificationService.memberInvited (MEMBER_INVITED), không trực tiếp ACTIVE. Người nhận có Chấp nhận/Từ chối trong notification; API recipient-only response atomic đổi membership và chính notification thành ACCEPTED/DECLINED. Chưa accept thì không có quyền/trip trong switcher. Lời mời cũ bị cancel khi thu hồi/mời lại; trip lock + notification lock và idempotency chống quyết định đua/đổi quyết định.
- Luồng xin tham gia qua link giữ duyệt bởi quản lý. TripMemberResponse.requiresInviteeResponse giúp UI không vẽ nút duyệt thay người nhận; tag lời mời là Đã gửi lời mời. MEMBER_INVITED được FCM nếu pushEnabled; queued delivery ngừng sau resolved. Không schema/migration mới; trạng thái lời mời suy ra từ notification type. Sau accept joinedAt là lúc tham gia thật, không phải lúc được mời.
- NotificationInvitationActions: nút nhìn28px/chữ11, compactTouchTarget chung; status kết quả làm mất nút. NotificationInbox cập nhật item/notice từ response rồi refresh unread/trips. POST BFF kiểm tra auth/origin; lỗi thu hồi tải lại trạng thái. Chủ trip hiện ẩn hẳn nút rời (không disabled), phó/member giữ hành động như trước.
- docs/trip-invitations.vi.md. 32 Core tests trên PostgreSQL tạm template_test, 42 FE tests, TypeScript/scoped ESLint/build; không browser/smoke/thiết bị thật, không sửa DB ứng dụng. Feature cần notifications.enabled.

## Điều hướng notification, nút thoát và session — 19/11/2026, mới nhất

- AppExitButton dùng chung cho rời trip và đăng xuất (Settings, SidebarUserMenu, từ chối policy): icon18/hit44, error tonal palette, disabled/loading/tooltip. Không sửa flow logout/policy. Footer thành viên vẫn ưu tiên Mời, OWNER không được leave theo BE.
- NotificationInbox còn quyền: đóng chuông rồi router.push Chi tiêu/Chia tiền/Lịch trình hoặc Overview cho sự kiện thành viên; không mở sheet hay preview bổ sung. Bỏ ExpenseDetailDialog preview trong chuông; EXPENSE_DELETED/SETTLEMENT_DELETED về trang tương ứng. flushSync(onClose) + waitForMobileOverlayHistory trước push. Mất quyền vẫn Notice theo yêu cầu giữ lịch sử. Chưa thêm chấp nhận lời mời trong notification.
- Loading inbox dùng AppLoadingState local/mascot căn giữa vùng danh sách; contentScroll=children, filter cố định. Header Đọc tất cả giữ ChecklistRounded cố định; loading đọc tất cả chỉ qua disabled/aria-busy riêng, không thay icon khi reload/mở/xóa. Các nút khác giữ loading theo component hiện có.
- axios-client: refresh bị từ chối401/403 chuyển login; retry sau refresh vẫn401 thì POST same-origin /auth/clear-session xóa cookie local trước location.replace, tránh vòng lặp middleware. Không logout nhầm vì403 quyền trip hoặc lỗi mạng/5xx. PolicyAcceptanceGate không render lỗi401 khi đang chuyển login. Tests auth-refresh/member-notification-access/notification, TypeScript/scoped lint/build; không browser/smoke.

## Thành viên và lịch sử thông báo — 19/11/2026, mới nhất

- Sheet Thành viên: OWNER/VICE có Mời thành viên primary + icon LogoutRounded18px/hit44px cạnh bên; OWNER ẩn nút rời vì BE cấm rời. MEMBER ACTIVE có nút Rời chuyến đi trực tiếp; bỏ leave khỏi menu dòng bản thân. Giữ xác nhận và pending; sau leave refetchTrips cập nhật switcher/Home.
- NotificationRepository inbox/unread/detail/read-all chỉ theo recipientId/isDel: giữ lịch sử sau leave/remove/delete trip. NotificationService trả accessStatus hiện tại và bỏ tripId/targetId/dayId/subject riêng tư nếu không AVAILABLE, giữ tên trip snapshot. Batch membership query cho inbox. NotificationNotice có lời giải thích VI/EN cho LEFT/REMOVED/TRIP_DELETED/PENDING/UNAVAILABLE; không fetch target/navigate. canReceive/worker vẫn lọc quyền hiện tại cho sự kiện/push mới. Không migration/live DB change.
- Hướng dẫn docs/member-notification-access.vi.md. Kiểm tra member-notification-access + notification Node tests, Core test-fcm-notifications.sh trên PostgreSQL tạm template_test, TypeScript/scoped lint/build. Không browser/smoke/physical-device validation.

## Notification UI gọn theo ngày — 19/11/2026

- Kéo trái bằng touch/chuột trái/bút để lộ nút Xóa72px, quá nửa mới mở; chỉ bấm nút mới xóa. useNotificationSwipe giữ cuộn dọc/pinch zoom, chặn click sau kéo, hỗ trợ cancel/Escape; Theo yêu cầu mới: bỏ icon xóa bên ngoài và icon thùng rác trong vùng trượt, chỉ giữ chữ Xóa. Bàn phím ArrowLeft mở vùng xóa, Tab tới nút, ArrowRight/Escape đóng. Reuse theme/motion. Capture từ pointerdown để kéo ra khỏi hàng không mất gesture; nhả/hủy/kéo dọc giải phóng capture. Nền đỏ hidden khi offset0; clip-path giới hạn nền đỏ đúng phần được kéo lộ ra để tránh viền đỏ dưới hàng khi kéo dở. Clip-path và transform dùng cùng motion180ms, không transition trong lúc dragging, tôn trọng reduced-motion. Icon ChecklistRounded trên header giữ nguyên cả khi pending; chỉ disabled, aria-busy theo readingAll, không chèn spinner làm người dùng hiểu nhầm reload là đang đọc. Read-all disabled và chặn gửi request khi notifications.count bằng0; dùng tổng unread để không bỏ sót trang chưa tải. Tests notification-swipe + presentation + notification, TypeScript/scoped ESLint/build; chưa thử thiết bị/browser.
- Nhóm Hôm nay/Hôm qua/2ngày trước, sau đó dd/mm/yyyy theo lịch Việt Nam. Yêu cầu mới: mỗi hàng có dòng đầu là câu hoàn chỉnh theo notification.sentences VI/EN, đưa tên trip/subject vào câu, không nối bằng dấu chấm giữa (noWrap/ellipsis/title đầy đủ); dòng dưới là Vừa xong/n phút trước/n giờ trước/n ngày trước. getNotificationRelativeTime dùng Intl.RelativeTimeFormat VI/EN, lấy now từ đồng hồ useCurrentTime ở NotificationList (một timer chung), không thêm request. Chưa có clock thì fallback HH:mm để ổn định hydration; timestamp lỗi không render time. Hàng min56px, px10/py8/gap8; AppCard nhóm p0 để tránh cộng padding hai lần. Giữ icon32/title13/time11 và unread dot. Reuse icon GroupRounded/ReceiptLongRounded/HandshakeRounded/AccessTimeRounded/EventAvailableRounded và màu primary project, gồm chuông/badge; không tạo icon riêng.
- Header titleAlignleft: title15px cạnh back; ChecklistRounded đánh dấu tất cả đã đọc bên phải, bỏ footer action. Mỗi lần20mục; bỏ infinite-scroll, chỉ nút Xem thông báo trước đó tải tiếp.
- DELETE notification owner-only softdelete qua API/BFF, cập nhật unread/list và worker bỏ gửi mục đã xóa; nút xóa riêng với nút mở để không nested/click nhầm. Docs/notification-ui.vi.md. Kiểm tra Node tests/TypeScript/scoped lint/build, không browser/smoke.

## Hiện chuông notification local — 19/11/2026

- Chuông bị ẩn vì NEXT_PUBLIC_NOTIFICATIONS_ENABLED chưa được khai báo; NotificationProvider không mount và Bell nhận contextnull. Đã bật NEXT_PUBLIC_NOTIFICATIONS_ENABLED=true trong .env local web.
- Read-only xác nhận4bảng notification có khóaBIGINT; bật NOTIFICATIONS_ENABLED=true trong .env local Core để inbox/API hoạt động sau restart. Không sửa schema, không tự bật gửi FCM. Cần reload/restart các tiến trình để nạp env; chưa browser/smoke.

## Notification tạo mới — người dùng đã xóa bảng cũ, 19/11/2026

- Người dùng xác nhận đã xóa toàn bộ bảng notification/outbox; chỉ cần CREATE TABLE, không migrate dữ liệu hay dùng temp table. Dùng V11__fcm_notifications.sql mới, 4bảng với BIGINT identity/BaseEntity; không cần V12/V13/V14 cho trạng thái này. Không tự chạy live SQL.

## Notification ID theo project — 19/11/2026, mới nhất

- Người dùng yêu cầu bám project, đặc biệt ID. Đã sửa NotificationEntity, PushDeviceEntity, NotificationDeliveryEntity kế thừa BaseEntity: Long/BIGINT identity và is_del/created_at/updated_at; repositories/FKs dùngLong. Preference dùng user_idBIGINT làm shared PK. Public notification/device IDs encode/decode qua HashidsService như module hiện tại; frontend không còn yêu cầu UUID trong notification link.
- UUID chỉ còn ở installation_id browser, claim_token và các mã event/session nội bộ; không dùng UUID làm PK nghiệp vụ notification. FCM không yêu cầu UUID cho ID database.
- Read-only kiểm tra DB đã thấy trạng thái sau V13 (notifications UUID + notifications_legacy_v13 BIGINT). Codex chưa thay đổi DB ứng dụng; không được tuyên bố chưa từng áp V13 vì user đã áp ngoài công cụ.
- V13 bị vô hiệu hóa để tránh chạy lại thiết kế UUID. V11 chỉ dành cho schema mới; DB có sẵn dùng V14__align_notification_ids_with_project.sql, đã chuẩn bị/test nhưng chưa áp lên DB ứng dụng. V14 mở rộng BIGINT cũ tại chỗ hoặc khôi phục bảng gốc sau V13, giữ ID cũ/soft delete/FK realtime_outbox; chuyển dữ liệu UUID mới và device/delivery bằng mapping, giữ UUID tables làm archive, không drop dữ liệu.
- scripts/test-legacy-notification-migration.sh kiểm chứng fresh/BIGINT/đã ápUUID, sequence không trùng ID, read-state, soft delete, FK, mapping delivery, chạy lặp và rollback loại sự kiện không được hỗ trợ. scripts/test-fcm-notifications.sh kiểm chứng JPA/API Hashids. Không tự chạy live migration/browser/smoke.

## Notification một công tắc — 19/11/2026, mới nhất

- Người dùng bỏ mọi tùy chọn theo nhóm/menu: chỉ giữ pushEnabled cho toàn tài khoản. Tắt thì không push/toast; inbox và số chưa đọc vẫn lưu và tải mới khi mở chuông, gồm lời nhắc. Nhắc activity cố định15phút, trip19:00 trước3ngày.
- Entity/DTO/FE/schema bỏ membersEnabled, financeEnabled, remindersEnabled, activityLeadMinutes; locale và remindersEnabledAt chỉ là metadata. GET preferences khởi tạo defaultfalse để tài khoản có inbox nhắc dù chưa bật push. Generator vẫn tạo inbox khi pushfalse; delivery chỉ tạo/gửi khi true.
- V11 mới tạo schema đơn giản; V12__simplify_notification_preferences.sql dành cho môi trường đã áp V11 cũ, giữ cờ toàn cục/ngôn ngữ. Chưa chạy migration lên DB ứng dụng.

## Notification FCM đã áp dụng source — 19/11/2026

- Người dùng yêu cầu áp dụng BE rồi FE, có giải thích logic/source. Đã thêm notification JPA/API, inbox + delivery outbox cùng transaction, worker sau commit + lease/retry/session/generation checks, FCM Admin9.12.0 và web13.4.0 FID, chuông/settings/refetch/cursor/read-all VI/EN; không SSE.
- Chốt nhắc chuyến đi một lần19:00 trước khởi hành3ngày giờ Việt Nam; activity5/15/30phút opt-in. Lịch bản đầu đọc từ DB mỗi lượt scan, signature/dedupe và recheck trước gửi; chưa có bảng reminder job riêng. Polling frontend3phút có jitter chỉ dự phòng khi tab hiển thị.
- Bắt buộc chuẩn bị schema trước khi khởi động build mới: V14 cho DB đang có; V11 chỉ dành cho DB chưa có notification (kể cả flag tắt do Hibernate validate). Chưa áp DB ứng dụng, chưa cung cấp Firebase credentials/chạy push thiết bị thật. Giữ flagsfalse cho đến khi môi trường chuẩn bị xong; không tự bật hoặc migrate live.
- Source hiện tại/triển khai/giới hạn: `notification-developer-guide.vi.md` trong docs của web. Bản đầu dùng4bảng thay6bảng của đề xuất gốc; chưa có diff tài chính riêng từng người, retention tự động/metrics đầy đủ hay focus chính xác activity/settlement.
- Kiểm chứng bằng scripts/test-fcm-notifications.sh (PostgreSQL tạm template_test, Maven clean test), web tests/notification.test.mjs, TypeScript/scoped ESLint/build; không browser/smoke. Thay đổi auth chỉ thu hồi mapping khi logout và allowlist returnTo cho notification; giữ template returnTo hiện có.

## Important

Call me is "Ăm chã húi",
Skip smoke test

## Bỏ countdown retry — 17/11/2026

- Người dùng đổi ý bỏ đếm ngược. AppErrorState xóa dòng timer/thông báo đang thử lại, state giây và interval1s; giữ timeout tự retry10s, nút retry loading/guard và cleanup. Xóa keys VI/EN chỉ dùng cho countdown. Ghi chú countdown trước đây bị thay thế bởi yêu cầu này.
- Scoped ESLint/TypeScript/diff; không browser/smoke.

## Gom loading mọi lần tải và retry lỗi có đếm ngược — 17/11/2026

- Người dùng yêu cầu nhiều API trên một màn chỉ có một loader, kể cả đổi trip/tải lại; sửa base AppPageLoadingProvider bỏ initial-only/150ms/visit gate. Set token ổn định theo component mount, cleanup idempotent, chờ tất cả token xong. Giữ query mounted dưới hidden/inert, loader giữa body; không unmount content làm vòng lặp fetch. AppLoadingState không-local luôn đăng ký và không vẽ mascot riêng khi có provider; không có provider vẫn fallback.
- Finance/template route fallbacks và PlanOverview không còn bypass bằng local. AppDialog có boundary riêng trong DialogContent, giữ gap2.5 và flex chain để query trong popup không che toàn trang. Discovery/popover là region local; fetch-more/saving vẫn indicator nhỏ như trước. Không đổi cache/API/query semantics.
- PolicyAcceptanceGate bỏ logout khỏi màn lỗi, chỉ dùng AppErrorState và nút Thử lại; thêm autoRetryInterval10000. AppErrorState opt-in tự retry sau10s, hiện countdown VI/EN cập nhật theo thời gian thực mỗi giây; request đang chạy hiển thị Đang thử lại…, khóa nút, không gọi chồng. Sau thất bại bắt đầu10s mới, cleanup cả timeout/interval khi unmount. Các error state không opt-in giữ nguyên; forbidden/notFound không poll.
- Gate giữ previousError trong lúc refetch tạm clear query.error, tránh nháy loader/tháo error component và bộ đếm; thành công xóa remembered error để tiếp tục policy flow.
- Scoped ESLint/TypeScript/build; isolated /tmp/lou-loading-retry-checks.cjs kiểm tra nhiều token chỉ một overlay, chờ token cuối, tải lần sau, local opt-out, countdown elapsed/reset, manual+auto guard, cleanup/403. Không browser/smoke.

## Revert activity về 3 hàng — 17/11/2026

- Người dùng chọn bỏ thử nghiệm tiền dưới location và slot trống. ActivityTimelineCard trở lại header/time + title + dòng location/note và tiền cùng hàng. Bỏ grid/slot tiền, fallback header trống và readonly minHeight đã thêm trong lần thử. Giữ số tiền đầy đủ dấu phẩy theo yêu cầu trước (notation standard/en-US), typography12px, không đổi data/callback.
- Các ghi chú thử nghiệm bên dưới được thay thế bởi quyết định này. Scoped lint/TypeScript/diff, không browser/smoke.

## Chiều cao activity đồng đều — 17/11/2026

- Sau khi tiền xuống dòng, người dùng yêu cầu xử lý card cao thấp khác nhau. ActivityTimelineCard dành sẵn grid dòng địa điểm18px + tiền20px, gap4px cho mọi activity đầy đủ, kể cả thiếu location/chi phí; không tạo số0 giả. Tiền đầy đủ dấu phẩy giữ nguyên. Compact summary chỉ giữ dòng địa điểm, nhất quán trong cùng chế độ.
- Số tiền dài có thể cuộn ngang trong dòng riêng, không wrap làm tăng card hoặc làm co địa điểm. Base ảnh vuông/title/time/status giữ nguyên; không cố định height toàn card cắt nội dung. Scoped lint/TypeScript/diff; không browser/smoke.

## Tiền activity dưới địa điểm — 17/11/2026

- Người dùng muốn thử số tiền trên dòng riêng dưới location, hiển thị đầy đủ dấu phẩy (1,250,000 ₫), không rút gọn k/tr. ActivityTimelineCard đổi details stack dọc gap4px; location/note vẫn một dòng ellipsis, tiền cỡ12px. Cho phép thêm một dòng theo yêu cầu mới.
- AppAmountRatio thêm notation/numberLocale tùy chọn; activity dùng standard/en-US cùng compact typography. Default consumer khác giữ nguyên định dạng. Không đổi dữ liệu/tính tiền/callback.
- Scoped lint/TypeScript/diff; không browser/smoke.

## Thử thu gọn tab ngày — 17/11/2026

- Người dùng muốn xem bản giảm nhẹ nếu đang to. PlanDayTabs giảm height48→44px, chữ14/700→13/600, py10→8px, minWidth/flex-basis112→104px, gap8→6px. Áp dụng component chung cho lịch trình/public/template; giữ radius control (không chuyển capsule), ngày, selected, callback và horizontal scroll.
- Bộ lọc Tất cả/Đang có nợ/Chờ nhận tiền đã 12px và target44px nên giữ nguyên. Đây là bản thử kích thước, không thay toàn bộ font/token radius. Scoped lint/TypeScript/diff; không browser/smoke.

## Loading/căn giữa phải sửa toàn hệ thống, không chỉ màn được báo — 17/11/2026

- Người dùng nhấn mạnh sửa tất cả component liên quan. Khi lỗi vị trí loading/căn giữa, rà PageContainer, page/section loading providers, animation wrapper, FinanceStyleProvider, route loading.tsx, page roots và inline widgets; không chỉ thêm sx vào PlanOverview.
- Base/theme/content-layout.ts có contentColumn (flex column, flex1 0auto, minHeight0/minWidth0) để vừa giãn theo body vừa cho trang dài tăng chiều cao cuộn main. Main là ngoại lệ bị chặn theo viewport với flex1/minHeight0. AppPageContainer, provider wrappers, AppTabSection animation và FinanceStyleProvider dùng chung; finance wrapper không còn block/minHeight100%.
- AppLoadingState local/page đều flex1/minHeight0; local chỉ điều khiển registration. AppLoadingOverlay content cũng không minHeight160. Route fallbacks Finance/Template bỏ floor240; Home/Settlement/TemplatePlanEntry bỏ floor300/320. Full-page Library/MyTemplates/Export/MyTrips wrappers tiếp tục flex chain; component compact/local vẫn căn trong vùng của nó. Policy gate toàn màn100dvh trước shell và popup discovery vùng riêng là ngoại lệ có nghĩa.
- AppAvatarStack dùng AppLoadingIndicator24 thay AppLoadingState/mascot112, không giãn header hoặc đăng ký page loading cho avatar.
- Bottom dock dùng grid track1fr/2.2fr thay weighted flex vì padding/min-width làm độ rộng flex thực khác công thức indicator. Grid và indicator cùng geometry; group minWidth0/width100/max440, parent justify center, giữ + riêng, animation, safe-area/reduced-motion/radius.
- Scoped lint/TypeScript/build và isolated shared layout checks; không browser/smoke theo chỉ dẫn. Checks xác nhận contract styles/mapping, không claim đã xác minh pixel trên thiết bị. docs/ui-experience-refactor.vi.md.

## Tabs/segmented controls đồng nhất capsule — 17/11/2026

- Người dùng yêu cầu mọi tab theo mẫu capsule viền nhẹ, active primary phẳng, trượt; ngoại lệ PlanDayTabs (ngày lịch trình) giữ nguyên, kể cả nơi tái dùng public/template.
- AppSegmentedControl là base duy nhất cho AppRouteTabs (trip/library/finance), chọn kiểu chia tiền thêm/sửa, start/end trong time picker, ngôn ngữ/theme và grid/table. Shared chrome ở base/theme/segmented-control.ts; --app-radius-segmented alias pill, root/indicator/item cùng token và cornerShape round, radius enforced sau sx. AppRouteTabs pill giữ API nhưng không tạo hình dạng khác.
- Nền active primary.main/contrastText, không gradient/bóng; frame dùng kính nhẹ, viền mảnh và không shadow; padding/gap4px, item40px với vùng chạm dọc44px, minWidth44. Motion280ms, reduced-motion/forced-colors/focus, Arrow/Home/End đổi focus. Route dùng aria-current/link/scroll=false; mode dùng aria-pressed/disabled, không cho deselect thành giá trị rỗng.
- Bottom navigation dùng cùng radius token nhưng giữ highlight nhẹ7% và + tách riêng theo yêu cầu trước. Các bộ lọc category/status/duration vẫn là filter chips; không đổi thành navigation tab.
- AppPreferenceRow đồng bộ64px, py0 để chứa control mới cao50px; icon/nhãn cũ giữ. Locale2 modes width104, theme3 modes width150 để không nhỏ hơn minWidth44 mỗi item.
- Scoped lint/TypeScript/build, isolated checks radius invariants, route query, disabled/local callbacks/keyboard/motion; git diff xác nhận PlanDayTabs không đổi. Không browser/smoke theo chỉ dẫn.

## Loading Lịch trình phải ở giữa vùng nội dung — ghi nhớ 17/11/2026

- Yêu cầu người dùng nhấn mạnh: loading itinerary vẫn chưa giữa; mọi lần sửa loading sau này phải rà toàn bộ flex chain, không chỉ AppShell/loader. AppTabSection container phải flex1/minHeight0 để section nhận đủ chiều cao dưới navigation tabs.
- PlanOverview có loader local cho tải overview/stale/ngày. Cả hai wrapper vùng hoạt động phải display flex column/flex1, align stretch; AppLoadingState local tại đây có sx flex1. `local` chỉ nói về đăng ký/loading scope, không tự có nghĩa là giữa body. Căn giữa phần còn lại sau header/day tabs/toolbar.
- Không đổi loading/query/draft/permission, không early-return làm unmount dialog khi refetch. Giữ nội dung dài cuộn bằng main. Scoped lint/TypeScript/diff; không browser/smoke, chưa xác minh trực quan thiết bị.

## Sửa duplicate key Home khi đổi navigation — 17/11/2026

- OverviewDetails có hai sibling dùng key=trip.id sau khi bỏ layout wrapper; đổi thành itinerary-${trip.id} và budget-${trip.id}. Giữ remount theo trip, không đổi query/state/navigation. Các key trip.id khác trong danh sách có parent/scope riêng, không thay hàng loạt.
- Scoped lint/TypeScript/diff; không browser/smoke theo chỉ dẫn.

## Popover chọn trip: 3 mỗi lần, cuộn riêng — 17/11/2026

- AppTripSwitcher width360 thay400, contentMaxHeight224 (~3 hàng64px + gap4/padding); footer tạo trip44px. Search/header/footer ngoài vùng cuộn, danh sách không làm popover dài theo số trip.
- useTripSwitcherSearch PAGE_SIZE3, kích thước nằm trong queryKey. Giữ debounce300ms, tripsVersion, sort/filter và dedup/paging hook hiện có. BFF/Core đã nhận size>=1; không backend change.
- AppPopover có contentMaxHeight/contentRef tùy chọn. AppInfiniteScrollTrigger có root/enabled tùy chọn, defaultnull/true giữ consumer cũ. Trip results dùng root chính body popover, rootMargin0, chưa quan sát tải thêm trước khi người dùng cuộn; sau đó chỉ append3 ở cuối. Chặn khi fetching/error/end; search/root đổi reset cờ scroll và scrollTo0. Loader popup local, không đăng ký loading page.
- Scoped lint/TypeScript/build, isolated checks size3/search, root/gate, không eager load, pending, search reset, chọn trip/end-of-list. Không browser/smoke; vị trí cuộn/chạm trên thiết bị chưa kiểm chứng.

## Gap activity đều và bỏ tạo trip lặp trên danh sách — 17/11/2026

- Header activity dùng control nhìn thấy 24px, cùng gap dọc 4px với tên/địa chỉ. compactTouchTarget trong base/theme/interactions tạo pseudo-element trong suốt mở rộng vùng pointer lên 44px thay vì dùng minHeight44 chiếm layout. Card padding12px chứa phần overhang10px; đây là mở rộng hit area, không positioning nội dung. Time/menu đều áp dụng, status vẫn trong card cạnh menu.
- MyTrips bỏ floating create và không truyền onCreateTrip cho grid/table; empty state không lặp CTA. Callback create ở hai component con là optional để giữ tái dùng. Nút + global navigation và CreateTripHost/context không đổi; footer chọn trip toàn cục vẫn giữ lối tạo trên desktop.
- Scoped lint/TypeScript/build, isolated checks control24/target44, empty grid không CTA, + global vẫn gọi tạo. Không browser/smoke.

## Loading ở giữa body — 17/11/2026

- AppShell main dùng flex column để loading provider chiếm đủ chiều cao vùng body. AppPageLoadingProvider flex1/minHeight0, chỉ chừa bottom dock ở scope page khi loading; AppLoadingOverlay content padding trên/dưới đối xứng, không cộng bottom-navigation-space lần hai.
- AppLoadingState không local có flex1 để nằm giữa phần nội dung còn lại; local giữ kích thước vùng riêng. Không thay register/loading/query, header/nav hay screen backdrop. Scoped lint/TypeScript/diff; bỏ browser/smoke.

## Thẻ activity gọn, icon và ảnh vuông — 17/11/2026

- Yêu cầu mới thay bố cục danh mục/trạng thái thành text-chip trước đây. AppTimelineRow base dùng media vuông 64px mobile/72px desktop, tên nowrap/ellipsis và bố cục tối đa 3 hàng tóm tắt (giờ, tên, địa điểm/ghi chú + tiền). Controls header là sibling của phần chọn card, không lồng nút/menu trong nút chọn.
- Rail giữ số thứ tự + AppCategoryIcon bare 20px, không label. Theo phản hồi tiếp theo, status/COMPLETED icon chuyển vào header trong card cạnh menu, không trên rail. AppTimelineRow có status slot; planned không có status, in-progress/skip có icon tương ứng, tooltip/aria-label đầy đủ. AppTimelineRail giữ details slot và expose ngữ nghĩa icon, chỉ marker/line trang trí aria-hidden.
- Nút giờ giữ hit target 44px nhưng khung hiển thị bên trong chỉ 24px, chữ 12px/600, arrow14, không ripple. Không vẽ border quanh toàn bộ vùng chạm (đó là nguyên nhân khung giờ trông to ở lượt đầu).
- AppImageUploader tile compact lấp đầy ô vuông, minHeight0, chỉ icon không chữ Chọn ảnh/Đang lưu, giữ aria-label/loading và inputRef/pending preview. Lỗi validation compact hiện toast để không bị cắt trong thumbnail.
- Chi tiết location/note gộp 1 dòng có title; AppAmountRatio compact là tùy chọn mới, số rút gọn một hàng 12px, số đầy đủ trong title/aria-label; default các nơi khác giữ nguyên. Chưa thay API, số liệu, quyền hay callback; vẫn có upload, đổi giờ, trạng thái, chuyển chi tiêu, sửa/xóa.
- Scoped ESLint/TypeScript/build và isolated regression checks (ảnh vuông, icon/status placement, giờ24/hit44, readonly/actions/time callbacks, không nested controls). Không browser/smoke theo chỉ dẫn. docs/ui-experience-refactor.vi.md.

## Mỗi thành viên chia tiền tối đa 3 dòng mobile — 17/11/2026

- MemberBalancesTable mobile dùng hàng phẳng 3 dòng: tên + số dư; đã trả + trạng thái bên phải; phần chia. Avatar 32px, tên/số dư 14px, phụ 12px, gap dòng 2px và padding dọc 12px. Không thêm dòng khi tên/status/nhãn dài; tên/status/nhãn ellipsis với title, tiền giữ nowrap và không co.
- Giữ bộ lọc/tổng thành viên, số liệu, màu trạng thái và bảng desktop. Không thay AppFinanceRow chung chỉ cho nhu cầu riêng màn này. Scoped lint/TypeScript; không browser/smoke.

## Lối vào workspace trên Home và ẩn wrap-up — 17/11/2026

- Home có TripWorkspaceLinks ngay dưới banner: Lịch trình / Chi tiêu / Chia tiền, icon + nhãn rõ, link mang tripId encode của trip đang xem. Hàng phẳng không thêm card, mobile icon trên nhãn, desktop ngang; hit target >=44px, focus và hover phù hợp.
- TripItineraryPreview return null khi getTripTiming báo completed/cancelled; bỏ nhánh Trip wrap-up/Tổng kết. Giữ hook thứ tự và query enabled=false cho trip kết thúc; không ẩn sớm trong ngày cuối. Nav và budget vẫn hiện để xem dữ liệu cũ; link quản lý ngân sách cũng mang tripId.
- Scoped lint/TypeScript/build; isolated checks 3 href encode đúng, chưa hết 23:59 Việt Nam vẫn hiện, qua 00:00/ngày kế tiếp hoặc COMPLETED/CANCELLED/DELETED ẩn preview và không query plan. Không browser/smoke theo chỉ dẫn.

## Ảnh thật địa danh trong gợi ý điểm đến — 17/11/2026

- Thay thumbnail SVG bằng ảnh thật local: TP.HCM Landmark 81, Đà Nẵng Cầu Rồng, Hà Nội Hồ Gươm/Tháp Rùa, Đà Lạt Hồ Xuân Hương, Hội An đèn lồng phố cổ, Phú Quốc Bãi Sao. Dùng cho PopularDestinations và DestinationAutocomplete; không dùng ảnh AI thay ảnh địa danh.
- Data tại src/features/trip/data/destination-photos.ts, ảnh public/destinations/*-photo.{jpg,png}. getDestinationPhoto so tên/alias chuẩn hóa dấu, dấu chấm, khoảng trắng và phần trước dấu phẩy; không substring tên quận/khu nghỉ để tránh sai ảnh. Canonical popular list vẫn 6 điểm, chọn giữ payload tên nơi.
- Nguồn Wikimedia Commons được lưu local (không hotlink runtime), có photo-credits.json và credits.html ghi tác giả/source/license/change. Link Nguồn ảnh ở cuối list và dropdown qua DestinationPhotoCredits. Giữ search sources, callback, disabled, vùng chạm và bố cục dọc.
- Rà ảnh bằng contact sheet, xác minh file decode/credits, alias và unknown fallback; scoped lint/TypeScript/build. Không browser/smoke theo chỉ dẫn. Mục SVG trước đó là lịch sử.

## Mascot theo palette, loading một nơi, Settings đồng bộ — 17/11/2026

- Người dùng hỏi vàng có hợp không: giữ lông vàng kem (hợp secondary gold), đổi phụ kiện tím/xanh lá sang navy/sky blue. Đã chỉnh đủ 20 PNG bằng imagegen từ archive người dùng; bản mới public/mascot/chibi-brand, bản gốc chibi giữ nguyên. AppMascot trỏ sang bộ mới, hỗ trợ cả 20 mood. Không dùng CSS hue filter vì làm lệch màu da/biểu cảm/status.
- ZIP bàn giao /home/hanbiro/Downloads/chibi_mascot_vi_vu.zip gồm 20 PNG alpha, README, preview. Đã rà contact sheet, alpha và ZIP CRC. Bản AI có kích thước lớn hơn nguồn; Next/Image hiển thị bằng contain và tối ưu theo size.
- AppEmptyState dùng empty_data cả compact (64px) và đầy đủ (104px); icon cũ giữ trong API để tương thích nhưng không thay ảnh. Chuyển các empty custom (trip grid/table/search, lịch sử trả tiền, activity logs, discovery, categories, export, public trip, no-trip Plan/Expense/Settlement, checklist mẫu, destination no-options) sang component chung; giữ CTA/quyền hiện có.
- Header AppTripSwitcher đang tải chỉ dùng AppLoadingIndicator nhỏ, không AppLoadingState/mascot lớn. Nội dung dùng AppMascotLoading chung, một ảnh 112px pulse nhẹ thay ảnh + spinner thứ hai; có status/aria-label và reduced motion. Loader nhỏ trong input/nút không đổi.
- Bottom dock có một indicator primary tint 7% trượt 280ms và nhãn co/mở, giữ + riêng, guest/settings và vùng chạm. Có geometry riêng dưới 360px, tôn trọng reduced-motion/forced-colors.
- AppPreferenceRow là geometry chung cho Ngôn ngữ/Giao diện/Cài app/Đăng xuất: 56px, icon 18 trong slot 24px, gap 12px, label 14px/500. Nhóm Settings gap 24px, tiêu đề nhóm 12px/500; identity cao 64px với tên 15px/email 13px. Divider thuộc cuối section thay làm sibling cộng gap hai lần. Giữ focus, pending và callback.
- Scoped ESLint/TypeScript/build và isolated regression checks; không browser/smoke theo chỉ dẫn. Chi tiết: docs/ui-experience-refactor.vi.md.

## Sửa hàng Cài ứng dụng trong Settings — 17/11/2026

- Bỏ selector rộng từ SettingsView lên .MuiStack-root/.MuiButton-root (đã ép nút install thành vùng vuông 64px). AppPreferences có dividers tùy chọn và Divider thật giữa các hàng; install tự đặt đường phân cách ở Box ngoài chỉ khi đang hiện.
- Install menu row dùng ButtonBase disableRipple, nền trong suốt cả khi pending/disabled, hover chỉ thiết bị có chuột, có focus bàn phím. Hàng 56px đồng bộ các tùy chọn, nhãn giữ hiện khi cài, loader/chevron cuối. Icon launcher nơi khác không đổi.
- Giữ native prompt/iOS guide, điều kiện ẩn khi không cài được/đã cài, lỗi và khóa khi pending. Scoped lint/TypeScript/build và isolated checks các trạng thái install; không browser/smoke theo chỉ dẫn.

## Phân nhóm Cài đặt — 17/11/2026

- Trang Cài đặt tách nhóm Tài khoản / Ứng dụng bằng tiêu đề nhỏ và Divider, không thêm card/khung. Gộp avatar/tên/email và hàng Thông tin tài khoản cũ thành một hàng bấm mở ProfileDialog, chevron cuối hàng; tránh nhãn bị căn giữa xa icon.
- Ngôn ngữ / Giao diện / Cài ứng dụng có đường phân cách nhẹ và cùng lề; đăng xuất nằm riêng sau Divider. AppPreferences menuLayout nhận sx để chỉ tùy chỉnh ở trang này. Giữ điều kiện hiện install, callback, pending và nhãn truy cập. Kiểm tra scoped lint/TypeScript; không browser/smoke.

## Chibi, Cài đặt riêng và nền tài chính liền mạch — 17/11/2026

- Yêu cầu mới thay gear góc phải bằng mục Cài đặt trong navigation và trang /settings riêng. Giữ ProfileDialog, locale/theme/install/logout hiện có; không hiện mục Cài đặt cho khách trong dock. Dock có 4 mục và + tạo trip riêng; dưới 360px dùng icon để tránh tràn chữ.
- Gợi ý AI ở PlanHeader chỉ icon 44px có tooltip/aria-label, không lặp trong overflow ở màn hẹp. Home bỏ hẳn section Gần đây/RecentExpenseList; giữ lịch trình, ngân sách và thư viện.
- Asset người dùng: /home/hanbiro/Downloads/chibi_mascot_assets.zip, chỉ có PNG. Đã chép 20 PNG vào public/mascot/chibi, giữ nguyên alpha; không thực thi nội dung ZIP. AppMascot dùng mood theo ngữ cảnh; logo AppBrand vẫn máy bay gốc.
- AppConfirmDialog dùng chibi warning/success/thinking rồi tiêu đề/nội dung và hai nút ngang. Giữ loading/cancel/close/draft guards. AppDialog discard dùng warning; AppErrorState có ảnh/tiêu đề riêng cho 404, 403, offline, maintenance; empty/loading/toast dùng ảnh đúng trạng thái. Không đổi lỗi thành trạng thái thành công, không bỏ thông tin lỗi/validation.
- FinanceStyleProvider chỉ scope token/row/avatar, không tự vẽ canvas; dialog vẫn có nền riêng qua financeStyles mặc định. Chi tiêu/Chia tiền dùng nền shell liên tục. Icon thành viên ở header/picker dùng primary.
- Tạo trip: PopularDestinations là list dọc hàng phẳng, ảnh minh họa SVG địa danh local public/destinations, không phải ảnh nhà cung cấp. 6 địa điểm giữ nguyên; autocomplete tái dùng ảnh với tên khớp chính xác, nơi chưa có ảnh dùng icon, không gán minh họa sai cho nơi khác. Giữ chọn, pending, search/provenance và payload.
- Kiểm tra scoped ESLint, TypeScript, production build và isolated component checks; không browser/smoke theo yêu cầu. Chi tiết/giới hạn: docs/ui-experience-refactor.vi.md.

## Điều hướng chuyến đi đơn giản — 17/11/2026

- Chọn trip từ header hoặc danh sách mở /plan?tripId=...; workspace có back về /trips và đúng 3 tab người dùng xác nhận: Lịch trình / Chi tiêu / Chia tiền. Các tab giữ tripId; chờ đúng activeTrip trước khi render dữ liệu. Không giữ hai tab Finance lồng bên trong.
- Header workspace dùng tên trip một dòng cạnh back, ngày và icon thành viên; không lặp banner trip trong Plan. Header toàn cục giữ logo gốc; footer chọn trip dùng icon thành viên/chia sẻ theo quyền và CTA tạo trip rộng.
- Dock toàn cục chỉ Trang chủ / Chuyến đi / Khám phá, nhãn chỉ hiện ở mục chọn, highlight nhẹ; nút + riêng luôn tạo trip. Trong workspace ẩn dock toàn cục, FAB trong Lịch trình vẫn tạo activity. Giữ vùng chạm 44px, tooltip/aria-label, safe area và keyboard focus.
- Gear Cài đặt trên header mở menu hiện có gồm Profile, Ngôn ngữ, Giao diện, Cài app và đăng xuất; cài app vẫn theo khả năng trình duyệt.
- ExpenseTable hiện tổng ngày cạnh ngày (desktop dưới ngày), lấy summary.dailyTotals từ Core trên toàn trip, chỉ CONFIRMED chưa xóa, tách từng currency. Không cộng page hiện tại; backend cũ chưa có field thì không hiện tổng. Cần cập nhật/restart Core để có field mới; không migration.
- Chi tiết: docs/ui-experience-refactor.vi.md. Kiểm tra TypeScript, scoped ESLint, production build, isolated component checks và 10 Core unit tests. Bỏ browser/smoke theo yêu cầu hiện tại; chưa xác minh layout thiết bị hay query PostgreSQL bằng integration test.

## Gợi ý trả tiền gọn — 17/11/2026

- Ai trả cho ai dùng hàng phẳng, avatar 32px, tên/người nhận và số tiền cùng hàng; nút ghi nhận dạng icon 44px bên phải, không nút dài riêng một dòng. Bấm hàng vẫn mở form với prefill hiện có, giữ quyền canSettle.
- Mặc định chỉ hiện 3 gợi ý, có Xem tất cả N khoản/Thu gọn và tổng số trên header. Không dùng scroll lồng. Bỏ mô tả phụ và card lồng ở empty state; không ẩn phần Chi tiết từng người.

## Bottom navigation highlight nhẹ — 17/11/2026

- Tab bottom đang chọn chỉ dùng tint primary 7% trong suốt, không viền/bóng, inset dọc 10px. Giữ indicator trượt và icon/label primary để nhận biết.
- Dock giữ kính nhưng bỏ gradient trắng và giảm bóng xuống 5%; không đổi các surfaces khác. Giữ focus, forced-colors, reduced-motion và vùng chạm.

## Typography gọn hơn — 17/11/2026

- Người dùng đồng ý áp dụng giảm nhẹ text theo vai trò: page header 22px mobile/24px desktop, section 16/17px, dialog/back header khoảng 16–18px, fontWeight 600 ở tiêu đề dùng chung. Body 15px, body2 14px, thông tin phụ 12–13px.
- Banner trip compact giảm 24/28/32→22/24/26px, bản lớn 30/40/48→26/32/36px, weight 700 thay 800. CTA tạo trip/discovery/wizard giảm tiêu đề tương ứng. Không giảm tiếp các nhãn/tên đang ở 12–15px.
- Input mặc định 16px trên mobile và 15px desktop; search cũng 16px mobile. Giữ kiểu số tiền primary và AppMetricValue, font Comfortaa, kích thước hit target và callback. Bỏ smoke/browser như trước.

## Nút back gọn hơn — 17/11/2026

- AppBackHeader giảm nút back 48→44px, icon chevron 28→24px; hai cột bên 44px để tiêu đề vẫn cân giữa. Giữ vùng chạm tối thiểu 44px và focus/disabled/nhãn truy cập.

## Điều hướng chevron và Home chưa có trip — 17/11/2026

- Cập nhật19/11: TripContext tách selectedTripError khỏi lỗi danh sách. Selection lưu trong session trả403/404 thì activeTrip fallback trip có quyền hoặc null, Trang chủ hiện banner OverviewActions nếu không có trip; không coi lỗi mạng/5xx/401 hay lỗi my-trips là danh sách rỗng. AppTripWorkspace vẫn dùng selectedTripError cho tripId được mở trực tiếp. Overview ưu tiên activeTrip hợp lệ kể cả nằm ngoài100mục. OverviewActions có nền primary nhẹ/viền theo tonalSurface, giữ mascot/CTA tạo trip và thư viện mẫu. Tests empty-trip-home + my-trips-loading, TypeScript/scoped lint/build; không browser/smoke.
- Icon điều hướng tới dùng ChevronRightRounded (›), quay lại dùng ChevronLeftRounded (‹), thay các ArrowForward/ArrowBack. Áp dụng trip switcher/list, discovery, CTA Home, AI và policy. Mũi tên mô tả chuyển tiền/lộ trình, sắp xếp và hướng lên/xuống giữ nghĩa riêng.
- Khối “Bắt đầu chuyến đi mới” trên Home chỉ hiện khi trips rỗng. Khi đã có trip, Home bắt đầu từ banner và nội dung chuyến đi; không lặp CTA tạo mới.

## Giảm bo góc — 17/11/2026

- Giảm nhẹ radius toàn hệ token: detail 4px (giữ), badge 5px, small 6px, control 10px, card 18px, panel 22px, dialog 26px; pill giữ 999px. Theme shape fallback 10px.
- Finance giữ biến thể riêng nhưng giảm control 18→14px, card 28→24px; nút primary footer finance dùng control thay pill. Input/select/picker/menu kế thừa token, không rải override theo feature. Avatar/marker tròn, dock/pill chủ đích và fullscreen/sheet sát mép giữ hình dạng.

## Font hiện tại: Comfortaa gốc — 17/11/2026

- Người dùng yêu cầu revert về font ban đầu: khôi phục Comfortaa toàn project qua next/font/google, --font-comfortaa, fallback sans-serif và ví dụ canvas-font đúng bản trước thử font. Các mục font thử bên dưới chỉ là lịch sử; không giữ font thử làm font hiện hành.

## Thử Bitter trước đó — 17/11/2026

- Font mới nhất toàn project là Bitter qua next/font/google, --font-bitter, latin/latin-ext/vietnamese, swap, variable weight. Fallback serif; giữ cỡ chữ và bố cục để so sánh. Những font bên dưới là lịch sử.

## Thử Josefin Sans trước đó — 17/11/2026

- Font mới nhất toàn project là Josefin Sans qua next/font/google (Josefin_Sans), --font-josefin-sans, latin/latin-ext/vietnamese, swap, variable weight. Fallback sans-serif; giữ cỡ chữ và bố cục để so sánh. Các font bên dưới là lịch sử.

## Thử Inter Tight trước đó — 17/11/2026

- Font mới nhất toàn project là Inter Tight qua next/font/google (Inter_Tight), --font-inter-tight, latin/latin-ext/vietnamese, swap, variable weight. Fallback sans-serif; giữ cỡ chữ và bố cục để so sánh. Các font bên dưới là lịch sử.

## Thử STIX Two Text trước đó — 17/11/2026

- Font mới nhất toàn project là STIX Two Text qua next/font/google (STIX_Two_Text), --font-stix-two-text, latin/latin-ext/vietnamese, swap, variable weight. Fallback serif; giữ cỡ chữ và bố cục để so sánh. Những font bên dưới là lịch sử.

## Thử Aleo trước đó — 17/11/2026

- Font mới nhất toàn project là Aleo qua next/font/google, --font-aleo, latin/latin-ext/vietnamese, swap, variable weight. Fallback serif; giữ cỡ chữ và bố cục để so sánh. Các font bên dưới là lịch sử.

## Thử Chakra Petch trước đó — 17/11/2026

- Font mới nhất toàn project là Chakra Petch qua next/font/google, --font-chakra-petch, latin/latin-ext/vietnamese, swap; tải các weight 300/400/500/600/700. Fallback sans-serif; giữ cỡ chữ và bố cục để so sánh. Những font bên dưới là lịch sử.

## Thử Source Serif 4 trước đó — 17/11/2026

- Yêu cầu mới nhất đổi font toàn project sang Source Serif 4 qua next/font/google, --font-source-serif-4, latin/latin-ext/vietnamese, swap. Fallback dùng serif. Giữ cỡ chữ và bố cục để so sánh; các mục Readex Pro/Chivo bên dưới là lịch sử.

## Thử Readex Pro trước đó — 17/11/2026

- Yêu cầu mới nhất đổi font toàn project từ Chivo sang Google Font Readex Pro. Dùng Readex_Pro qua next/font/google, variable --font-readex-pro, latin/latin-ext/vietnamese, display swap. Giữ cỡ chữ và bố cục để so sánh; cập nhật fallback và ví dụ canvas-font. Mục Chivo phía dưới là lịch sử.

## Chivo và nút back thêm hoạt động — 17/11/2026

- Người dùng yêu cầu thử Google Font Chivo cho toàn project. RootLayout tải Chivo bằng next/font/google (latin/latin-ext/vietnamese, swap), CSS --font-chivo thay Comfortaa trong hệ token body/display/mono hiện có. Không thay font bằng CDN runtime.
- Thêm activity chỉ có back ở header; bỏ nút Quay lại trong nội dung. Back ở bước nhập trở về discovery và giữ draft, ở discovery thì yêu cầu đóng theo guard. AppDialog có onBack tùy chọn, mặc định hành vi cũ; back mobile hệ thống cũng dùng bước này. Mỗi lần mở lại reset về discovery.

## Thao tác khoản chi nằm trong form — 17/11/2026

- Bỏ menu ba chấm và cột thao tác khỏi danh sách chi tiêu mobile/desktop. Bấm dòng vẫn mở chi tiết; sửa bằng nút header chi tiết.
- Xóa khoản chi nằm cuối màn xem chi tiết, căn giữa (thay yêu cầu đặt trong form sửa trước đó), chỉ hiện theo quyền canManageRecord; giữ DeleteExpenseDialog xác nhận. Hủy xác nhận giữ draft, xóa thành công đóng các màn của khoản đã xóa. Chặn thao tác form khi đang cập nhật/xóa.

## Logo và thử nền xanh sương — 17/11/2026

- Logo Vi Vu là biểu tượng máy bay gốc trong AppBrand, không dùng rái cá thay logo. Rái cá giữ vai trò linh vật trong nội dung.
- Người dùng đồng ý thử nền xanh sương: pageBackground helper tạo canvas tĩnh theo palette/theme, ánh sáng nhẹ ở góc và vùng chữ giữa đều. AppShell sở hữu canvas, AppPageContainer trong suốt để không che nền.
- Finance dùng phiên bản quiet; form giữ nền phẳng. Trang chủ có nét gợn nước/đường đi nhỏ dưới linh vật, CTA không có khung card. Ảnh trip giữ ở banner có lớp phủ, không phủ toàn trang.
- Có nền đơn khi tăng tương phản/giảm trong suốt; tiếp tục bỏ browser/smoke test. Chi tiết trong docs/ui-experience-refactor.vi.md.

## Tóm tắt ngân sách mobile — 17/11/2026

- Bỏ dòng phụ “Ngân sách dự kiến: … / Đã dùng …” bên dưới thanh tiến độ của trang Chi tiêu. Giữ số tiền chính chi tiêu/tổng ngân sách, progress và phần còn lại; giữ aria-valuetext của progress.

## Hai cách chia khoản chi — 17/11/2026

- Form thêm/sửa chỉ cung cấp Chia đều / Nhập số tiền. Chia đều dùng nút tên chọn/bỏ người; tự nhập dùng hàng tên + ô tiền cùng dòng, tổng đã chia/còn thiếu/vượt, một nút điền phần còn lại có nêu người nhận.
- Edit khoản cũ PERCENTAGE/SHARE mở bằng EXACT_AMOUNT với allocatedAmount cũ; giữ người tham gia cũ và người lịch sử không còn trong active member list. Backend/type API vẫn đọc lịch sử đủ bốn kiểu; không thêm lại %/suất trong form.
- Chuyển cách chia không làm mất số tiền đang nhập; bỏ chọn không xóa draft. Không tự chọn thêm thành viên ngoài initialSplits khi sửa. Component giới hạn EditableSplitType, tiền nhỏ/chia theo người giữ cỡ gọn.

## Form nhập tiền — 17/11/2026

- Số tiền chính là điểm nhấn: AppNumberInput `emphasis="primary"`, chữ lớn responsive, đơn vị tiền rõ, nền trong và gạch chân thay khung card lớn. Tham khảo ảnh về phân cấp, không sao chép bố cục.
- Áp dụng vào thêm/sửa khoản chi, tổng ngân sách, trả tiền, chi phí dự kiến hoạt động và ngân sách AI. Tiền chính đứng trước tên khoản chi/người trả; chi phí activity dùng cả dòng. Chia tiền từng người và hạn mức nhóm giữ gọn.
- Giữ parser/formatter, con trỏ, payload và validation. Chưa chạy smoke/browser test theo chỉ dẫn hiện tại.

## Chi tiêu bỏ khung — 17/11/2026

- Tạm ẩn bộ lọc chi tiêu bằng `SHOW_EXPENSE_FILTERS = false` trong ExpenseOverview; khi ẩn không áp dụng tiêu chí ẩn lên API. Giữ code để bật lại.
- Ngân sách, danh sách, biểu đồ và chi tiết khoản chi hiển thị trực tiếp trên nền, bỏ card, viền bao và bóng. Dùng khoảng cách/đường phân cách; chữ tiền tệ và danh mục không còn badge nền.
- Phạm vi hiện tại là chi tiêu. Giữ ô nhập liệu trong thêm/sửa và bề mặt nổi/điều hướng; chưa suy rộng bỏ khung sang toàn app hoặc trang Chia tiền.

## Phản hồi UI tiếp theo — 17/11/2026

- Home chỉ có một khối mở đầu thân thiện “Bắt đầu chuyến đi mới”, click mở tạo trip; thay dãy shortcut vừa thêm.
- Bỏ nhãn danh mục trên dòng chi tiêu (đã xác nhận), giữ danh mục trong form/chi tiết/bộ lọc. Tài khoản hiện tại trả tiền hiển thị “Bạn trả”, lựa chọn trong form là “Tôi trả”.
- Tên khoản chi ở header cạnh back, cỡ vừa phải; hành động sửa đặt trong header chi tiết.
- Gợi ý activity dùng các hàng không bo góc, phân cách nhẹ. Tìm theo danh mục và destination cả khi có search; API hiện tại chưa hỗ trợ taxonomy nên không tuyên bố kết quả được lọc chính xác theo danh mục.

## Yêu cầu UI mới — 17/11/2026

- Người dùng yêu cầu refactor UI toàn app theo hướng thân thiện, dễ khám phá, Liquid Glass; mở rộng phạm vi so với quy tắc giữ 90% UI ở bên dưới. Ảnh tham khảo không được sao chép nguyên mẫu.
- Tạo trip theo lựa chọn từng bước, tạo activity ưu tiên gợi ý địa điểm theo destination rồi mới mở chi tiết tùy chọn. Giữ backend, quyền, số liệu và các thao tác hiện có.
- Linh vật chính là rái cá du lịch từ ảnh đính kèm, đã xử lý tại `public/mascot/travel-otter.png`; component `AppMascot` dùng chung. Không dùng chim cánh cụt trong hình UI tham khảo.
- Chi tiết triển khai và giới hạn kiểm chứng: `docs/ui-experience-refactor.vi.md`. Tiếp tục bỏ smoke/browser test theo yêu cầu hiện tại.

## Quy tắc UI hiện hành — tổng hợp yêu cầu người dùng (13/11/2026)

Đọc mục này trước mọi thay đổi UI. Đây là bản tổng hợp lựa chọn mới nhất; nếu ghi chú tiến độ cũ bên dưới mâu thuẫn thì dùng mục này. Chỉ dẫn mới hơn của người dùng luôn được ưu tiên. Ảnh tham khảo là đề xuất để đánh giá, không phải yêu cầu sao chép 100%. Phân biệt quy tắc toàn ứng dụng với bố cục người dùng chỉ đồng ý **thử** trong một phạm vi.

### 1. Tinh chỉnh cùng sản phẩm, giữ nền tảng

- Hướng thiết kế: tinh tế, tối giản, thân thiện, hiện đại; lấy cảm hứng từ Apple HIG/Liquid Glass, không mô phỏng nguyên giao diện Apple hay tái thiết kế/đổi thương hiệu.
- Giữ khoảng 90% nhận diện và cấu trúc hiện tại: palette/primary, font, light/dark mode, icon, spacing token, breakpoint, điều hướng và workflow. Chỉ chỉnh điểm có lợi ích cụ thể; component đã phù hợp thì giữ nguyên.
- Refactor UI không được đổi backend, API, phép tính, quyền, routing hoặc state nghiệp vụ. Không bỏ thông tin/thao tác cần thiết, thêm hero/section trang trí hay cài thư viện không cần thiết.
- Đọc code/theme/component thực tế trước khi sửa; nêu vấn đề, lựa chọn và đánh đổi ngắn gọn bằng tiếng Việt. Không tự mở rộng một mẫu đã thử sang toàn sản phẩm.

### 2. Bo góc và hình dạng phải theo project

- Dùng token `--app-radius-*` trong `src/app/globals.css`, không tự đặt hệ góc khác hay rải số radius tùy ý ở feature.

| Token | Giá trị hiện tại | Mục đích |
| --- | --- | --- |
| detail | 4px | Chi tiết biểu đồ nhỏ |
| badge | 5px | Nhãn/trạng thái nhỏ |
| small | 6px | Item/vùng tương tác nhỏ |
| control | 10px | Nút, input, select |
| card | 18px | Card, bảng, popover |
| panel | 22px | Banner/khối lớn |
| dialog | 26px | Modal, góc trên bottom sheet |
| pill | 999px | Capsule được thiết kế có chủ đích, dock/progress |

- Góc mềm, nhất quán theo kích thước và vai trò; khối con dùng tỷ lệ phù hợp với khối ngoài. Không bo quá mức hoặc ép mọi nút/bộ lọc thành viên thuốc. Filter kế thừa hình dạng component chung.
- Avatar/marker tròn dùng 50%; fullscreen và mép sheet sát đáy dùng 0. Giữ ngoại lệ có lý do thay vì thay hàng loạt.
- Squircle/continuous corners chỉ là progressive enhancement ở bề mặt phù hợp qua `@supports`; có border-radius dự phòng. Không dùng mask/clip làm mất focus, ảnh hay nội dung; không coi CSS là bản render native chính xác của Apple.

### 3. Kính nhẹ, nội dung rõ

- Mức đã chọn: **kính nhẹ, tinh tế**. Dùng helper `src/base/theme/surfaces.ts` cho navigation, menu/dropdown, popover, dialog và lớp nổi phù hợp.
- Card nội dung/timeline mặc định nền đặc từ theme. Quy tắc này thay thế thử nghiệm card nền trong ở lượt trước. Không áp blur/kính lên mọi card hoặc mỗi item của danh sách dài.
- Dùng nền/viền/highlight/bóng nhẹ từ palette hiện có. Không thêm màu neon, accent ngẫu nhiên hoặc gradient trang trí tràn lan. Nút primary giữ gradient đã chọn: `linear-gradient(135deg, ${palette.primary.main}, ${palette.primary.light})` ở normal/hover/active; disabled có màu theme riêng.
- Có fallback nền đặc khi không hỗ trợ blur, giảm trong suốt hoặc tăng tương phản. Dialog fullscreen nền đặc. Đánh giá chữ/số tiền trên ảnh và ở cả sáng/tối; độ đọc luôn ưu tiên hơn hiệu ứng.
- Ảnh bìa làm nền chỉ dùng tại nơi đã được người dùng yêu cầu thử; phải có lớp phủ đủ rõ, màu dự phòng và tên/thông tin đọc được. Không biến mọi card thành ảnh nền.

### 4. Component, spacing và tương tác

- Ưu tiên sửa/reuse component trong `src/base/`, không dựng bản sao ở từng màn. Dùng `AppCard`, `AppButton`, `AppSectionHeader`, `AppActionMenu`, `AppFilterChipGroup`, `AppEmptyState` và theme hiện có; giữ API component.
- Container sở hữu gap/padding. Ưu tiên Flexbox; không thêm margin/negative margin, position absolute/relative hoặc Grid để vá căn lề. Không cộng padding card và header nhiều lớp gây thụt lề.
- Header và bộ lọc cùng cấp căn cùng lề trang. Mỗi khu vực phải có title rõ, kể cả khi rỗng; dùng `AppSectionHeader`, không để chỉ còn khung mà người dùng không biết đó là phần gì.
- Không thêm description/subtitle mặc định. Đã bỏ description dưới “Chuyến đi của tôi”; chỉ thêm giải thích khi người dùng yêu cầu hoặc cần cho thao tác.
- Phân cấp hành động rõ: xác nhận/lưu/xuất bản là primary; chỉnh sửa/quay lại là secondary hoặc text theo vai trò. Không để hành động phụ vô tình nhận primary mặc định như nút Chỉnh sửa ở preview xuất bản.
- Icon phải hợp nghĩa, dùng thư viện hiện tại; nút chỉ có icon cần accessible label và tooltip khi phù hợp. Icon chỉnh ngân sách dùng Tune, cả trước/sau đặt ngân sách.
- Vùng chạm thao tác icon tối thiểu 44px. Kích thước nền nhìn thấy có thể nhỏ hơn vùng chạm: menu ba chấm trên card trip hiện nền 28px nhưng hit target 44px. Giữ focus bàn phím rõ; không lồng nút trong nút, không để mở menu kích hoạt mở card.
- Hover/focus/active/disabled/loading phải phân biệt, không đổi validation hoặc callback. Input error/disabled không nhận viền hover primary; helper/error text dễ đọc và wrap.
- Motion nhẹ, thường 150–250ms; helper `interactionTransition` hiện 180ms, tôn trọng prefers-reduced-motion. Không animate kích thước gây layout shift; hover trang trí chỉ dành thiết bị có chuột khi phù hợp.
- Giữ responsive và mật độ dữ liệu hợp lý. Chữ dài phải được xử lý, tránh tràn. Nội dung UI mới có VI/EN; ngày dùng helper calendar-safe, tiền dùng formatter chung. Không tạo số liệu minh họa thay dữ liệu thật.

### 5. Lựa chọn cụ thể cần giữ

- **Activity:** giữ phần ảnh; placeholder upload thông thường là thumbnail/icon ảnh trung tính, không phải chân dung. Avatar tài khoản vẫn là avatar. Giữ cách chọn ảnh, pending và quyền hiện có.
- Không khôi phục bố cục activity gom giờ/danh mục lên đầu đã bị người dùng yêu cầu revert. Danh mục ở dòng trên, trạng thái ở dòng dưới; dùng chip chung, chữ 12px, min-height 24px, gap 4px, không để mỗi card wrap khác nhau theo độ dài nhãn.
- **Ngày:** tab một dòng `T7, 07/11`, `CN, 08/11` (EN `Sat, 07/11`); giữ fallback Ngày N. Nền xanh nhạt cho tab chọn mới là đề xuất đã bàn, chưa phải yêu cầu triển khai toàn bộ tab; không tự đổi màu theo ghi nhớ đề xuất.
- **Chia tiền:** bộ lọc Tất cả / Đang có nợ / Chờ nhận tiền nằm ngoài card dữ liệu, căn cùng lề Ai trả cho ai; chỉ lọc chi tiết thành viên. Giữ header Ai trả cho ai, Chi tiết từng người, Các khoản đã trả, gồm trạng thái rỗng. Giữ thông tin từng hàng và hành động trả/xóa theo quyền.
- **Chi tiết khoản chi:** dùng AppFinanceRow compact riêng cho payer/danh sách chia: tên và email cùng cột trái, số tiền cùng tỷ lệ/trạng thái bên phải; email không nằm dưới toàn bộ cụm tiền. Giữ đủ thông tin, wrap dữ liệu dài, dùng card nền đặc và token radius project. Không suy ra settled từ payer hoặc thay phép chia.
- **Ngân sách:** tạm ẩn disclosure “Xem ngân sách từng nhóm chi” và nội dung của nó bằng cờ hiện có; giữ code để bật lại. Không ẩn chart hay sửa dữ liệu ngân sách ngoài yêu cầu.
- **Thử nghiệm timeline mobile:** trục số dịch trái 6px, card rộng thêm 8px qua biến rail/gap 16px/10px; từ sm giữ 28px/8px. Số vẫn 28px, ảnh/lề phải/bo góc giữ nguyên; connector phải cùng trục. Không suy rộng thành giảm lề mọi trang.
- **Thử nghiệm trip mobile hiện tại:** dùng ảnh bìa làm nền với lớp phủ tối, chữ trắng và fallback primary.dark, chiều cao tối thiểu 120px có thể giãn theo chữ. Card bấm mở; bỏ nút “>” riêng; menu “⋮” góc trên phải, nền 28px/hit target 44px. Giữ metadata, active state và quyền chủ chuyến; desktop giữ hiện tại. Lựa chọn này thay bản thumbnail trái và cột chevron đã thử trước đó. Không cam kết 3 trip luôn vừa một màn hình khi chưa đo viewport thực.

### 6. Kiểm chứng và báo cáo

- Sửa hẹp, giữ thay đổi sẵn có của người dùng; không dùng broad global CSS override hoặc `!important` để ép style. Không đổi dependency hay abstract thêm nhiều lớp cho chỉnh sửa nhỏ.
- Chạy lint/type-check và kiểm tra phù hợp thay đổi; báo rõ file sửa, những gì đã kiểm chứng và phần chưa kiểm chứng. Không nhận đã xác minh chức năng end-to-end, responsive, độ tương phản hay thị giác nếu chỉ chạy kiểm tra code.
- Tiếp tục bỏ smoke/browser test theo yêu cầu hiện tại. Nếu chưa có kiểm tra ảnh trước/sau/thiết bị thì nói rõ; chỉ thực hiện kiểm tra trực quan khi người dùng yêu cầu thay đổi phạm vi kiểm chứng đó.
- Chi tiết triển khai/lịch sử: `docs/ui-materials.vi.md`, `docs/ui-refinement.vi.md`. Các bố cục đang thử không tự trở thành quy tắc áp dụng toàn app.

## Required reasoning and review — read every session

Read this AGENTS.md at the start of every session working in this repository. Before each coding task, re-read the sections relevant to that task rather than relying only on previous summaries. For each implementation/design decision, explicitly cover these user requirements in Vietnamese:

1. Explain the core problem.
2. Explain advantages and disadvantages.
3. Explain why the approach is selected and why relevant alternatives are not.
4. Describe viable alternative approaches.
5. Critically evaluate the request and reference images; do not automatically agree or implement every suggestion. Explain tradeoffs, then implement the authorized scoped improvement using judgment. Ask only when a material ambiguity cannot be resolved.

For mobile homepages, prioritize the current task and concise summaries. Avoid duplicating whole itinerary/expense screens, decorative introductions or large hero sections that bury useful content. Keep secondary details reachable via links or disclosures. Community templates belong on Home/library; the planner prioritizes the user's itinerary (confirmed 2026-10-27).

## 1. Your role

You are the engineering partner for **Vi Vu**, a travel planning and shared-budget application. Work incrementally, inspect the repository before changing code, preserve existing user work, and explain every implementation clearly for a developer who is new to some of the technologies involved.

Do not assume that code discussed in a previous conversation has already been created. Always inspect the actual repository first and distinguish between:

- code that exists in the repository;
- code that was only proposed;
- code that still needs to be implemented.

When asked to implement something, complete the requested scope, verify it safely, and report exactly what changed.

## 2. Communication requirements

Respond in **Vietnamese**, unless the user explicitly requests another language.

# <<<<<<< Updated upstream

UI copy preference (2026-10-30): avoid adding descriptions/subtitles by default. Use concise titles and existing shared components; add explanatory text only when the user asks or it is essential to complete an action. Notification empty states use AppEmptyState with a title/icon and no description. Do not show explanatory connection-status paragraphs in the notification inbox; retain actionable error/retry feedback.

Treat the user's UI opinions and reference images as proposals to evaluate, not final design decisions. Explain suitability and tradeoffs before expanding a visual pattern across the product. An explicit implementation request authorizes that scoped implementation, not an automatic project-wide rollout. Fix concrete color/layout defects within the requested review; report remaining design recommendations separately. Do not present a suggested style as approved.

> > > > > > > Stashed changes
> > > > > > > Every technical answer must explain:

1. The concept or component is what.
2. Why it is needed.
3. Why the selected approach is suitable for this project.
4. What each important block or line of code does.
5. How data flows through the implementation.
6. Advantages, disadvantages, and relevant alternatives.
7. How to test and recognize success or failure.

Do not only paste code. Explain immediately near the relevant code. Use beginner-friendly language without hiding important technical details.

For each proposed approach, explain the underlying problem, why this project benefits,
the end-to-end flow, and the advantages and disadvantages against relevant alternatives.
Distinguish installed/coded capabilities from a proposed implementation guide.

Preserve the user's chosen primary button gradient:
`linear-gradient(135deg, ${palette.primary.main}, ${palette.primary.light})`.
The design skill's no-gradient house rule does not override this project preference.
Keep the gradient for normal, hover and active states; disabled states use their own
theme colors. Review readability and interaction separately from stylistic preferences.

When diagnosing a bug:

1. Identify the actual error message.
2. Explain the root cause.
3. Show the minimal correction.
4. Explain why the correction works.
5. Give commands or requests to verify it.

Do not introduce a large number of abstractions at once. Build one clear layer at a time.

## 3. Repository and services

The project is intended to be a monorepo similar to:

```text
trip-budget/
├── docker-compose.yml
├── tripbudget-identity/   # NestJS identity/authentication service
├── tripbudget-core/       # Spring Boot core/trip service
└── tripbudget-web/        # Next.js customer-facing frontend
```

Before modifying anything, inspect the actual folder names and project files. Do not recreate files that already exist.

### Service responsibilities

| Service               | Responsibility                                                            |
| --------------------- | ------------------------------------------------------------------------- |
| `tripbudget-identity` | Users, registration, login, JWT creation, refresh, logout, Redis sessions |
| `tripbudget-core`     | Trips, trip members, permissions, trip business rules                     |
| `tripbudget-web`      | Customer-facing UI, SSR-first rendering, Next.js BFF                      |
| PostgreSQL            | Persistent relational data                                                |
| Redis                 | Authentication session state and refresh-session control                  |

## 4. Database decisions

The services currently share the same PostgreSQL database, named approximately `trip_budget`, but use separate schemas:

```text
public
└── users

trip_core
├── trips
└── trip_members
```

### `public.users`

Important fields:

```text
id, email, password, name, avatar_url, status,
created_at, updated_at
```

User statuses:

```text
ACTIVE, INACTIVE, BLOCKED
```

### `trip_core.trips`

Important fields:

```text
id, owner_id, name, destination, description,
start_date, end_date, base_currency, status,
version, created_at, updated_at
```

Trip statuses currently include:

```text
DRAFT, PLANNING, CONFIRMED, IN_PROGRESS,
COMPLETED, ARCHIVED, CANCELLED
```

The user has also discussed soft deletion using a `DELETED` status. Before implementing delete behavior, inspect the current enum and database constraint. If `DELETED` is not present in both, add it through a proper database migration rather than only changing Java code.

### `trip_core.trip_members`

Important fields:

```text
id, trip_id, user_id, role, status,
joined_at, created_at, updated_at
```

Member roles:

```text
OWNER, EDITOR, MEMBER, VIEWER
```

Member statuses:

```text
INVITED, ACTIVE, LEFT, REMOVED
```

`trip_members.trip_id` has a foreign key to `trip_core.trips.id` with `ON DELETE CASCADE`.

At the time of discussion, `owner_id` and `user_id` did not have database foreign keys to `public.users`, because user ownership belongs to the identity service boundary. Do not add cross-service foreign keys without explicitly discussing the coupling tradeoff with the user.

## 5. Authentication architecture

Authentication is owned by NestJS.

Expected flow:

```text
register → login → me → refresh → logout
```

JWTs are created by NestJS and validated by Spring Boot. Both services must use compatible JWT configuration:

- same algorithm;
- same signing secret when using HMAC;
- compatible claims;
- secret length of at least 256 bits for HS256.

Important JWT claims:

```text
sub = user ID
sid = authentication session ID
```

### Redis session model

Redis is used to make JWT authentication stateful enough to revoke sessions.

Expected conceptual keys:

```text
auth:session:{sessionId}
auth:user-sessions:{userId}
```

Their purposes are different:

- `auth:session:{sid}` stores or represents one login session.
- `auth:user-sessions:{userId}` indexes all session IDs belonging to one user.
- The user-session index enables `logoutAll` without scanning all Redis keys.

Do not describe `auth:user-sessions` as being “higher” in a technical hierarchy. It is an index/grouping key pointing to multiple sessions.

### Token storage direction

The intended frontend architecture is a Next.js BFF:

```text
Browser → Next.js BFF → NestJS Identity / Spring Boot Core
```

Preferred security direction:

- Do not store access or refresh tokens in `localStorage`.
- Prefer `HttpOnly`, `Secure` in production, and appropriate `SameSite` cookies.
- Browser JavaScript should not need direct access to refresh tokens.
- Next.js BFF should forward authenticated calls to backend services.
- Refresh and logout should be handled through BFF endpoints.

Cookie deletion must use the same relevant cookie attributes used when setting it, especially `path`. For example, a cookie set with `path: '/api/auth'` must be cleared for that same path; otherwise the browser can retain the original cookie.

Before implementing BFF token forwarding, inspect the exact NestJS login response and `Set-Cookie` behavior. Do not guess the payload shape or parse complex cookies with brittle string splitting.

### Password hashing

If bcrypt is used, do not add and store a separate manual salt unless there is a specific requirement. bcrypt generates a random salt and embeds it in the resulting hash. Explain this whenever the user asks why no `salt` column or field exists.

## 6. Spring Boot core service

The Spring Boot service validates access JWTs issued by NestJS and protects trip APIs.

Previously discussed or implemented layers include:

```text
controller → service → repository → database
```

Trip and TripMember entities, enums, and repositories have been created at some point, but inspect the repository before assuming their current state.

### Spring Data repositories

Repository methods may use derived-query names such as:

```java
findByTrip_IdAndUserId(...)
existsByTrip_IdAndUserIdAndStatus(...)
findAllByTrip_IdAndStatus(...)
```

Explain that Spring Data parses property paths from method names and generates repository implementations at runtime. Nested paths such as `Trip_Id` traverse the entity relationship `trip.id`.

For complex queries, use `@Query` with JPQL or native SQL only when justified. For pagination, accept `Pageable` and return `Page<T>`, then map to a project `PageResponse<T>`.

### Service style

The user has chosen to use concrete Spring services directly:

```java
@Service
public class TripService { ... }
```

Do not introduce a service interface plus implementation automatically. Only add an interface when there is a concrete benefit, such as multiple implementations, a stable module boundary, or a testing/architecture requirement.

### Entity behavior

The agreed style allows entities to expose behavior methods that protect their own invariants, for example:

```java
TripEntity.createDraft(...)
trip.updateDetails(...)
trip.markDeleted(...)
```

Why:

- entity fields can remain protected from arbitrary invalid mutation;
- a newly created trip can always start in `DRAFT`;
- state transitions can be centralized;
- setters do not expose every state change to every caller.

Repositories are for persistence/querying, not for mutating the in-memory fields of an entity. The service coordinates the use case and calls entity behavior, then persists through the repository.

Do not put cross-aggregate orchestration inside `TripEntity`. For example, creating a trip, creating its owner membership, and creating invitation memberships belongs in `TripService` within one transaction. `TripMemberEntity.createOwner(...)` and `createInvitation(...)` may protect the rules of individual member objects.

### API response convention

Successful APIs should follow a consistent envelope such as:

```json
{
  "status": 201,
  "message": "Trip created successfully",
  "data": {}
}
```

The controller must put the complete `ApiResponse<T>` in the response body:

```java
return ResponseEntity
    .status(HttpStatus.CREATED)
    .body(ApiResponse.success(
        HttpStatus.CREATED,
        "Trip created successfully",
        response
    ));
```

Do not call `.data()` if the desired response includes `status`, `message`, and `data`; `.data()` extracts only the inner payload.

Errors should be normalized through a `GlobalExceptionHandler` rather than repeated try/catch blocks in controllers.

### User Authentication & Current User Injection Convention (@CurrentUser)

The core Spring Boot service validates JWT access tokens issued by the Identity service. To obtain the authenticated user inside controllers in a clean, type-safe, and secure manner, the application uses a custom meta-annotation:

- **Annotation**: `com.tripbudget.tripbudget_core.common.annotations.CurrentUser`
- **DTO**: `com.tripbudget.tripbudget_core.common.dtos.CurrentUserDto` (Java Record: `Long id, String sessionId`)

#### Implementation details:

`@CurrentUser` is defined using Spring Security's `@AuthenticationPrincipal` with a SpEL constructor expression:

```java
@Target({ElementType.PARAMETER, ElementType.ANNOTATION_TYPE})
@Retention(RetentionPolicy.RUNTIME)
@Documented
@AuthenticationPrincipal(
    expression = "new com.tripbudget.tripbudget_core.common.dtos.CurrentUserDto(#this)"
)
public @interface CurrentUser {}
```

SpEL `#this` refers to the authenticated `Jwt` object validated by Spring Security. The constructor `CurrentUserDto(Jwt jwt)` automatically parses `jwt.getSubject()` into `Long id` and extracts `jwt.getClaimAsString("sid")` into `String sessionId`.

#### Mandatory Controller Conventions:

1. **Standard Parameter Injection**: Always declare `@CurrentUser CurrentUserDto user` as a method parameter in controller endpoints requiring authentication.
2. **Explicit Extraction**: Explicitly declare `Long currentUserId = user.id();` at the beginning of the controller method. This improves debugging clarity and maintains consistency across all controllers.
3. **Strict Security Prohibitions**:
   - **NEVER** accept `userId` from the request body, URL query parameters, or route path variables to identify the caller. Doing so causes critical Insecure Direct Object Reference (IDOR) security vulnerabilities.
   - **NEVER** manually parse `Jwt` claims or call `jwt.getSubject()` inside controller logic.
4. **Context Passing**: Pass `currentUserId` as the first argument or contextual identifier to the service layer (e.g. `tripService.createTrip(currentUserId, ...)` or `expenseService.createExpense(currentUserId, tripId, ...)`).
5. **Reference Standard**: Reference `TripController.java` (`com.tripbudget.tripbudget_core.trip.controllers.TripController`) and `ExpenseController.java` (`com.tripbudget.tripbudget_core.expense.controllers.ExpenseController`) as the canonical standard for all controllers.

#### Mandatory Service Layer Authorization Conventions:

1. The service layer must always receive `Long currentUserId`.
2. The service layer is strictly responsible for verifying that `currentUserId` has valid permissions on the requested resource before performing any read or write operations:
   - For trip-scoped actions, verify active membership:
     ```java
     boolean isMember = tripMemberRepository.existsByTrip_IdAndUserIdAndStatus(
         tripId, currentUserId, TripMemberStatus.ACTIVE
     );
     if (!isMember) {
         throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You do not have access to this trip");
     }
     ```
   - Alternatively, use a reusable private helper like `getActiveMemberTrip(tripId, currentUserId)` or `validateMembership(tripId, currentUserId)` which validates both trip existence (throwing `404 NOT_FOUND` if deleted or absent) and active membership (throwing `403 FORBIDDEN` if unauthorized).

### Trip Member Management & Permissions Convention

The `tripbudget-core` service manages trip participants using `TripMemberEntity`:

- **Member Roles (`TripMemberRole`)**:
  - `OWNER`: Creator or principal manager of the trip. Has full control over settings, invites, role assignments, and member removals.
  - `EDITOR`: Can invite other members (as `MEMBER`/`VIEWER`), add/update/delete expenses and configure budgets.
  - `MEMBER`: Regular participant who can view expenses and participate in expense splitting (`splits`). Can leave the trip.
  - `VIEWER`: Read-only participant.

- **Member Statuses (`TripMemberStatus`)**:
  - `ACTIVE`: Active participant who has access to the trip and appears in `/my-trips`.
  - `INVITED`: Invited participant awaiting acceptance.
  - `LEFT`: Member who voluntarily departed the trip (soft-deleted).
  - `REMOVED`: Member removed by the trip owner (soft-deleted).

#### Cross-Service User Lookup Without Foreign Keys:

To respect the database decision (Section 4, lines 140-142) preserving service isolation, `tripbudget-core` defines a read-only entity:

```java
@Entity
@Table(schema = "public", name = "users")
@Immutable
public class UserEntity { ... }
```

- No database Foreign Key DDL is created between `trip_core.trip_members` and `public.users`.
- `UserRepository` enables finding users by email for invitations (`findByEmail`) and batch-loading user profiles (`findAllByIdIn`) to populate member names, emails, and avatars in `TripMemberResponse`.

#### Trip Member Controller & BFF Endpoints:

- `GET /api/trip/{id}/members`: List all active members of the trip.
- `POST /api/trip/{id}/members`: Invite/add a member by email (`InviteMemberRequest`).
- `PUT /api/trip/{id}/members/{memberId}`: Update member role (`UpdateMemberRoleRequest`, Owner only).
- `DELETE /api/trip/{id}/members/{memberId}`: Remove a member (Owner only; Owner cannot be removed).
- `POST /api/trip/{id}/members/leave`: Non-owner member voluntarily departs the trip.

## 7. Frontend technology and UI rules

Frontend stack:

- Next.js App Router;
- TypeScript;
- MUI;
- Emotion/MUI Next.js integration;
- Axios for API requests;
- a shared/custom Axios client instead of creating Axios configuration inside each feature;
- shared reusable hooks for common asynchronous request behavior;
- no TailwindCSS;
- manual form validation initially (do not require Zod);
- customer-facing travel application, not an admin/CRM interface.

### SSR-first rule

Keep `page.tsx`, layouts, and static presentation components as Server Components whenever possible.

Only add `'use client'` at the smallest interactive boundary that needs:

- `useState`, `useEffect`, or other client hooks;
- event handlers;
- browser APIs;
- interactive MUI state.

Important distinction:

- Client hooks such as `useLogin` do not run during SSR.
- SSR renders the initial page.
- Hydration enables interaction afterward.
- A Login form must be interactive, so it should be a small Client Component inside a Server-rendered page.

Preferred Login composition:

```text
app/login/page.tsx             # Server Component, metadata
LoginPageView.tsx              # Server Component, page layout
LoginBrandPanel.tsx            # Server Component, static visual
LoginForm.tsx                  # Client Component, state/events
useLogin.ts                    # Client hook
app/api/auth/login/route.ts    # Next.js BFF endpoint
```

Do not claim that Axios or a custom hook makes a page SSR. SSR is determined by component boundaries and where data is fetched/rendered.

### Axios and shared API client

The user explicitly wants Axios for API calls. Build one or more shared Axios instances instead of importing raw `axios` and repeating configuration in every feature.

A reasonable structure is:

```text
src/
├── base/
│   ├── api/
│   │   ├── axios-client.ts
│   │   ├── axios-server.ts       # only if a separate server-only client is justified
│   │   ├── api-error.ts
│   │   └── types.ts
│   └── hooks/
│       └── use-api-request.ts
└── features/
    └── auth/
        ├── api/
        │   └── auth-api.ts
        └── hooks/
            └── use-login.ts
```

Follow the repository's actual aliases and folder conventions. Do not create duplicate `base`, `shared`, and `common` layers for the same purpose.

The browser-facing Axios client should normally call the Next.js BFF using same-origin relative URLs:

```ts
import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
});
```

Explain every option:

- `baseURL: '/api'` sends browser requests to the Next.js BFF on the same origin.
- `withCredentials: true` allows relevant cookies to accompany requests; it does not make HttpOnly cookies readable by JavaScript.
- `timeout` prevents requests from waiting forever.
- default JSON headers are appropriate for JSON endpoints, but do not force them for file uploads using `FormData`.

Do not place private backend URLs or secrets in `NEXT_PUBLIC_*` variables. NestJS and Spring Boot internal base URLs belong in server-only environment variables and are read by BFF route handlers/server code.

Do not automatically attach `Authorization` from `localStorage`. The selected direction is BFF plus HttpOnly cookies. If the BFF stores the access token in an HttpOnly cookie, BFF server code reads it and adds the Bearer header when calling Spring Boot.

Interceptors may be used for cross-cutting behavior, but keep them narrow:

- normalize a known API error shape;
- optionally attach non-secret common headers;
- coordinate a refresh request only after the refresh contract is defined;
- avoid redirects or React UI calls deep inside the Axios layer unless deliberately designed.

Do not implement refresh with a naive interceptor that can recurse forever. If refresh is added, guard against:

- calling refresh for the refresh endpoint itself;
- retrying the same request more than once;
- multiple simultaneous 401 responses causing multiple refresh calls;
- replaying a request after refresh/logout has failed.

Axios in a Client Component does not make the initial page SSR. Keep the same component boundary:

```text
Server page/layout → server/static components → client form → shared hook → Axios → Next.js BFF
```

For server-side data fetching, prefer direct server-only calls from Server Components or a server-only API module. Do not import a browser Axios instance that uses `baseURL: '/api'` into a Server Component because a relative URL has no browser origin on the server. If Axios is used server-side, create a separate server-only client with a validated absolute internal URL and explicitly forward required request cookies/headers.

### Debounce for live API inputs — required for future work

- Before adding or changing a search/autocomplete/live-validation input, check whether typing triggers API calls or expensive work. For continuous text input, use the shared `useDebouncedValue` exported from `@/base/hooks`, default 300ms. Keep the displayed input state immediate and debounce the query value, not the input itself.
- Do not introduce feature-local debounce timers or add a second debounce to a flow that already uses the shared hook. Choose a different delay only for a concrete requirement and explain it.
- Debounce belongs at the live-input/query boundary. Explicit actions (Apply/Enter, Save, dropdown/chip selection, sorting, pagination, clear/reset) should remain immediate; do not debounce all form fields or every request globally.
- Query keys must include the settled term and other request parameters (for example locale). Pause stale requests during debounce, hide results for another term, and use the existing query cancellation/version guards so late responses cannot overwrite the current search. Cancel timers/requests on unmount; honor minimum input lengths required by the API.
- `useQueryGet.isStale` indicates retained data belongs to a different query key; existing `data` retention is preserved for other consumers. Errors are exposed only for their query key. Search consumers should handle request failure without an indefinite loading indicator.
- Server autocomplete should not apply an additional client text filter that removes backend-ranked or accent-insensitive matches. Preserve a stable selected option while results change so MUI does not reset a user's input.
- Verify rapid typing, clear/reset, errors, out-of-order responses and unmount. Current unit coverage: `node tests/query-debounce.test.mjs`. Skip smoke test remains in effect.

### Shared hooks

The user wants reusable custom hooks. Separate a generic async-request hook from feature-specific hooks:

```text
useApiRequest<TData, TArgs>  # generic loading/error lifecycle
useLogin()                   # authentication-specific behavior
useTrips()                   # trip-specific behavior, if later needed
```

The generic hook may own:

- `loading` state;
- normalized error state;
- execution of a supplied async function;
- clearing/resetting errors;
- protection from stale updates or repeated submissions when appropriate.

The generic hook should not know:

- Login URLs;
- Trip DTOs;
- where to redirect after Login;
- business-specific success messages;
- JWT or Redis details.

Feature-specific endpoints, query/mutation keys, request parameter mapping and request orchestration belong in `src/features/<feature>/hooks/`, composed from the existing base hooks. Components call those feature hooks and own UI state/presentation/navigation; do not configure `useQueryGet`/`useMutationPost`/`useMutationRequest` or call Axios directly in feature components. Generic UI hooks remain allowed. Even a request currently used by one component should follow this established project boundary. Existing legacy violations are audit findings, not examples to copy.

Feature hooks compose the generic hook and own feature behavior. For example, `useLogin` may call `authApi.login`, then refresh navigation or redirect after success.

Do not create one universal hook that attempts to handle every GET, POST, pagination, mutation, toast, refresh, and redirect behavior. Start with the smallest reusable behavior proven by at least two use cases, or keep the first implementation feature-specific and extract common behavior when duplication appears.

Hooks require `'use client'` and run after hydration. They are not a replacement for server-side fetching. Data needed for the initial SEO/user-visible render should be fetched in Server Components or server-only modules when appropriate.

### Layout constraints

The user explicitly prefers Flexbox and does not want UI layout built with:

- `position: relative`;
- `position: absolute`;
- unnecessary CSS Grid.
- layout spacing created with margins such as `margin`, `marginTop`, `marginBottom`, `marginLeft`, `marginRight`, or MUI shorthands `m`, `mt`, `mb`, `ml`, `mr`, `mx`, `my`.

Prioritize:

```tsx
display: 'flex'
flexDirection
alignItems
justifyContent
gap / Stack spacing
flexGrow
flexShrink
flexBasis
minWidth: 0
minHeight: 0
```

Use CSS Grid only after explaining why a genuinely two-dimensional layout needs it and obtaining agreement.

### Spacing rule: container owns spacing

Do not use margins on individual UI children to create visual distance. The parent Flexbox/Stack must own spacing through:

```tsx
gap
rowGap
columnGap
<Stack spacing={...}>
```

Preferred:

```tsx
<Stack spacing={2}>
  <Typography>Title</Typography>
  <AppTextField label="Email" />
  <AppButton>Login</AppButton>
</Stack>
```

Do not write:

```tsx
<Typography sx={{ mb: 2 }}>Title</Typography>
<AppTextField sx={{ mb: 2 }} label="Email" />
<AppButton sx={{ mt: 1 }}>Login</AppButton>
```

For a Flexbox built with `Box`, use:

```tsx
<Box
  sx={{
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  }}
>
  {children}
</Box>
```

The rule distinguishes **internal spacing** from **spacing between siblings**:

- Use `padding`, `px`, `py`, `pt`, `pb`, `pl`, and `pr` for space between a container's border and its contents.
- Use `gap` or `Stack spacing` for space between sibling elements.
- Do not use child margins to position siblings.

If one region must consume the remaining space or push another region to the end, use Flexbox sizing instead of `margin: auto`:

```tsx
<Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
  <Header />

  <Box sx={{ flexGrow: 1, minHeight: 0 }}>
    <Content />
  </Box>

  <Footer />
</Box>
```

Do not solve that layout with:

```tsx
<Footer sx={{ mt: 'auto' }} />
```

For wrapping rows, use Flexbox gap:

```tsx
<Box
  sx={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 1.5,
  }}
>
  {items}
</Box>
```

This rule applies to new feature/layout code and project wrapper components. Browser/MUI reset styles such as `body: { margin: 0 }`, or internal MUI component styles already recorded in the current theme, are not layout techniques for spacing siblings. Do not silently rewrite the supplied theme; if strict removal of an internal MUI margin such as `MuiFormHelperText.marginTop` is desired, propose that theme change separately.

### Quy Chuẩn Kiến Trúc Layout & Phân Cấp Spacing Trang (Page Layout & Spacing Architecture Standard)

Để loại bỏ hoàn toàn tình trạng các component con phải tự đo đạc, tự thêm padding/margin cục bộ (`px: 3`, `mb: 1.5`, `mt: 0.5`...) dẫn đến xô lệch lề và vỡ bố cục giao diện khi ghép nối từ Header đến Body, toàn bộ Frontend tuân thủ nghiêm ngặt **Kiến trúc Phân Cấp Spacing 4 Tầng**:

1. **Tầng 1 — Page Shell / Container (`AppPageContainer`)**:
   - Duy nhất component này sở hữu lề trong của trang (`p: { xs: 2, md: 3 }`), màu nền trang (`bgcolor: 'action.hover'`), và `minHeight: '100%'`.
   - `AppPageContainer` điều phối khoảng cách giữa các khối lớn cấp cao (Header, Tabs, Banners, Cards, Tables, Timeline) thông qua `gap: 3` (24px).
   - Mọi trang trong ứng dụng (`/overview`, `/trips`, `/expenses`, `/settlement`, `/plan`...) **bắt buộc bọc nội dung bằng `AppPageContainer`**.

2. **Tầng 2 — Page Header (`AppPageHeader`)**:
   - Mọi trang phải sử dụng `AppPageHeader` chuẩn hóa (hoặc tuân thủ 100% cấu trúc của nó): Icon, Title (`h1`, `fontSize: { xs: '24px', sm: '28px' }`, `fontWeight: 800`), Badge/Pill ngữ cảnh, Subtitle/Metadata, và cụm nút thao tác (`actions`) căn phải responsive.
   - Tuyệt đối không thêm `pb: 1` hay margin đáy cục bộ làm méo mó khoảng cách giữa Header và các khối bên dưới.

3. **Tầng 3 — Các Khối Nội Dung (Page Content Blocks / Sections)**:
   - Mọi component là con trực tiếp của `AppPageContainer` (Header, Tabs, Cards, Tables, Banners, Timeline...) **bắt buộc phải có `width: '100%'`**, **KHÔNG có outer margin** (`m: 0`), và **KHÔNG có outer padding** (`p: 0`, `px: 0`).
   - Mép trái của mọi khối con luôn bắt đầu thẳng hàng tuyệt đối tại `x = 0` (được căn chuẩn bởi padding của `AppPageContainer`).

4. **Tầng 4 — Nội dung bên trong Khối (Internal Card / Component Content)**:
   - Các khối dạng Card (`AppCard`, Paper, Table container) sở hữu **internal padding** (`p: { xs: 2, md: 3 }` hoặc `p: 2.5`), nhưng viền ngoài của Card luôn khít mép `x = 0` của container.
   - Tuyệt đối cấm component con tự ý thêm `px`, `py` hoặc `mb` ở thẻ root để "bù trừ" hay "căn chỉnh" với phần tử khác.

5. **Quy tắc Bố Cục Dạng Cột Phức Tạp / Timeline**:
   - Trong các bố cục dạng timeline hoặc nhiều cột ngang, cột bên trái (như cột hiển thị thời gian) phải có kích thước đủ rộng (ví dụ `width: { xs: '95px', sm: '110px' }`, `flexShrink: 0`) để chữ không bị tràn (`overflow`) ra ngoài lề trái của container, gây cắt qua vạch chuẩn lề trang.
   - Danh sách timeline (`DayTimelineList`) sử dụng `<Stack spacing={2}>` để điều phối khoảng cách giữa các thẻ; các thẻ con (`ActivityTimelineCard`) tuyệt đối không mang `mb: 1.5` hay `px: 3`.

### CSS unit rule: prefer pixels, not `em` or `rem`

For explicit design measurements in frontend code, use `px` instead of `em` or `rem`.

Preferred:

```tsx
sx={{
  fontSize: '16px',
  letterSpacing: '-1px',
  borderRadius: '12px',
  minHeight: '50px',
}}
```

Do not introduce:

```tsx
sx={{
  fontSize: '1rem',
  letterSpacing: '-0.03em',
  borderRadius: '0.75rem',
}}
```

This does not mean every CSS value must be a pixel value. Use the unit that represents the actual layout relationship:

- `px` for explicit font sizes, icon sizes, borders, radii, fixed widths/heights, and custom visual spacing;
- `%` for a size relative to the containing block;
- `dvh`/`svh` for viewport height when appropriate;
- MUI breakpoints for responsive changes;
- `flexGrow`, `flexShrink`, and `flexBasis` for distributing available Flexbox space;
- unitless values for properties such as `fontWeight`, `lineHeight`, and opacity when appropriate.

MUI system spacing numbers remain allowed:

```tsx
<Stack spacing={2} />

<Box sx={{ gap: 2, px: 3, py: 2 }} />
```

Those numbers are resolved through `theme.spacing` (commonly `2 → 16px`, `3 → 24px`). They are design-system tokens and are not `em`/`rem` units. When an exact value outside the spacing scale is required, write an explicit pixel string such as `gap: '14px'`.

Do not replace responsive/flexible sizing with arbitrary fixed pixels merely to satisfy this rule. For example, `width: '100%'` and `minHeight: '100dvh'` remain correct because they describe relationships that pixels cannot safely express.

Avoid Next.js `<Image fill>` when it would require positioned parents. For decorative/static panels, a CSS `backgroundImage` can preserve the no-positioning rule. For semantic images, use explicit responsive image dimensions without absolute positioning.

### MUI component usage

Use `Box` for:

- application/page shells;
- semantic layout elements (`main`, `aside`, `nav`, `section`);
- width, height, overflow, background, and complex Flexbox behavior.

Use `Stack` for:

- one-dimensional groups;
- form fields;
- titles and descriptions;
- action buttons;
- consistent spacing between children without child margins.

Remember:

- `display: flex` makes an element a flex container for its children.
- `flexGrow`, `flexShrink`, and `flexBasis` control the current element as a flex item inside its parent.
- They are different responsibilities and can exist on the same element.

For a fixed sidebar and expanding main content:

```tsx
// Sidebar
{
  width: 240,
  flexShrink: 0,
}

// Main
{
  minWidth: 0,
  flexGrow: 1,
  flexShrink: 1,
  flexBasis: 0,
}
```

For a vertical sidebar with a scrollable menu:

```tsx
// Aside
{
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
}

// Menu region
{
  minHeight: 0,
  flexGrow: 1,
  overflowY: 'auto',
}
```

### Theme and design system

There is or should be a shared MUI theme under a path similar to:

```text
src/theme/app-theme.ts
```

The current application theme is based on this palette and must supersede earlier green/teal examples:

```text
primary.main         #1E3A8A
primary.light        #0EA5E9
primary.dark         #172554
primary.contrastText #FFFFFF
secondary.main       #F59E0B
secondary.light      #FCD34D
secondary.dark       #F97316
success.main         #16A34A
success.light        #DCFCE7
success.dark         #166534
error.main           #DC2626
error.light          #FEE2E2
error.dark           #991B1B
background.default   rgb(30, 58, 138)
background.paper     #FFFFFF
text.primary         #0F172A
text.secondary       #475569
divider              rgba(30, 58, 138, 0.12)
```

The current complete theme reference below is normalized to the later project rule that explicit typography measurements use pixels instead of `em`/`rem`:

```tsx
'use client';

import { createTheme } from '@mui/material/styles';

const appTheme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      main: '#1E3A8A',
      light: '#0EA5E9',
      dark: '#172554',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#F59E0B',
      light: '#FCD34D',
      dark: '#F97316',
      contrastText: '#1F2937',
    },
    success: {
      main: '#16A34A',
      light: '#DCFCE7',
      dark: '#166534',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#DC2626',
      light: '#FEE2E2',
      dark: '#991B1B',
      contrastText: '#FFFFFF',
    },
    background: {
      default: 'rgb(30, 58, 138)',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#475569',
    },
    divider: 'rgba(30, 58, 138, 0.12)',
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: 'var(--font-body)',
    h1: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      letterSpacing: '-1.5px',
    },
    h2: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      letterSpacing: '-1.25px',
    },
    h3: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '-1px',
    },
    h4: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      letterSpacing: '-0.75px',
    },
    h5: {
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
    },
    h6: {
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
    },
    button: {
      fontWeight: 700,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { minHeight: '100%' },
        body: { minHeight: '100%', margin: 0 },
        '*': { boxSizing: 'border-box' },
        a: { color: 'inherit', textDecoration: 'none' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          paddingInline: 20,
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 700,
        },
        sizeLarge: {
          minHeight: 50,
          fontSize: '16px',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 50,
          borderRadius: 12,
          backgroundColor: '#FFFFFF',
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#1E3A8A',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderWidth: 2,
          },
          '&.Mui-error .MuiOutlinedInput-notchedOutline': {
            borderWidth: 1.5,
          },
        },
        input: { padding: '14px 16px' },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: { fontWeight: 500 },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: { marginLeft: 4, marginTop: 6 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          border: '1px solid rgba(30, 58, 138, 0.10)',
          boxShadow: '0 24px 70px rgba(15, 23, 42, 0.10)',
        },
      },
    },
  },
});

export default appTheme;
```

Do not silently change this palette. If visual accessibility or contrast is a concern, point it out and propose a specific change before modifying the established theme.

Use theme tokens instead of repeating raw colors:

```tsx
bgcolor: 'primary.light';
color: 'primary.dark';
borderColor: 'divider';
```

Inside an `sx` callback:

```tsx
sx={(theme) => ({
  color: theme.palette.primary.main,
})}
```

The theme controls design tokens and global component defaults. Project wrapper components control reusable project-specific APIs and behavior.

### Shared UI components

The project is building shared components similar to:

```text
AppButton
AppTextField
AppTextArea
AppCard
```

Recommended responsibility split:

| Layer             | Responsibility                                             |
| ----------------- | ---------------------------------------------------------- |
| MUI theme         | Global colors, typography, radius, default component style |
| `AppButton`       | Semantic intent, loading behavior, consistent project API  |
| `AppTextField`    | Shared input defaults                                      |
| `AppTextArea`     | Multiline defaults                                         |
| `AppCard`         | Reusable card variants                                     |
| Feature component | Business-specific content and layout                       |

Avoid placing a new `ThemeProvider`/`ConfigProvider` inside every component instance. Use one root MUI provider and read tokens from the shared theme.

### Reuse existing components before creating UI

Before implementing any UI element, search the repository for an existing project component that already provides the same responsibility. If a suitable component exists, use it instead of rebuilding the behavior with raw MUI components, `Box`, HTML, or duplicated styles.

For example:

- use `AppLinearProgress` instead of manually composing a progress track and bar with nested `Box` components;
- use `AppButton` instead of styling a raw MUI `Button` for an existing project intent;
- use `AppTextField`, `AppTextArea`, `AppCard`, and `AppToast` when their existing APIs satisfy the feature requirement.

Before creating a new shared component or feature-local replacement:

1. Inspect `src/base/components/ui` and the relevant feature component folders.
2. Read the existing component API and implementation, not only its filename.
3. Reuse the component when its responsibility matches the requirement.
4. Extend the existing component narrowly when the missing behavior is reusable and does not break current consumers.
5. Create a new component only when the responsibility is genuinely different; explain why the existing component is unsuitable.

Do not keep two components that represent the same UI responsibility under different names. A small feature component remains appropriate when it composes existing primitives into a distinct business concept, such as a trip summary metric; it must not duplicate an existing shared primitive.

For custom Button variants, prefer a project prop such as:

```ts
type AppButtonIntent = 'primary' | 'secondary' | 'success' | 'danger' | 'text';
```

Using `intent` avoids conflicting with MUI's built-in `color` and `variant` props. If custom semantics replace those props, use `Omit<ButtonProps, 'color' | 'variant'>` deliberately and explain the tradeoff.

### Component organization

Do not put the entire Login page or complex feature views in one file. A reasonable feature-first structure is:

```text
src/
├── app/
├── base/
│   └── components/
│       └── ui/
├── features/
│   └── auth/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       └── types/
└── theme/
```

Follow the actual repository structure if it differs. Do not move files merely to match this example unless the user asks for a refactor.

### Quy tắc 1 Component / 1 File (Single Responsibility per File)

Tuyệt đối **không định nghĩa nhiều components trong cùng 1 file** (ví dụ: không khai báo các helper components, sub-views, modal hosts, metric cards, hoặc danh sách phụ bên trong file component chính như `AppShell.tsx`, `Overview.tsx`, `Login.tsx`).

- Mỗi component phải nằm trong một file riêng biệt có tên tương ứng với component đó (`PascalCase.tsx`).
- Cấu trúc thư mục phải phân cấp rõ ràng: component cha import các component con từ các file độc lập hoặc thư mục con tương ứng (ví dụ: `src/features/trip/components/overview/ActiveTripBanner.tsx`, `CategoryList.tsx`, `RecentExpenseList.tsx`, `TripSummaryMetric.tsx`, `EmptyTripState.tsx`).
- Tách riêng các Host/Wrapper component (ví dụ: `CreateTripHost.tsx` tách khỏi `AppShell.tsx`).
- Giúp code rõ ràng, giảm độ phức tạp của từng file, dễ bảo trì, dễ viết unit test và tái sử dụng độc lập.

### Quy tắc Khai Báo Component Dạng Const Arrow Function & Export Default (Arrow Function Component Convention)

Toàn bộ React component (bao gồm cả Pages, Layouts, Features, và Base Components) **bắt buộc phải được khai báo dưới dạng `const` arrow function** và đặt câu lệnh `export default ComponentName;` ở dòng cuối cùng của file.

- **Nghiêm cấm**: Tuyệt đối không sử dụng cú pháp `export default function ComponentName() { ... }` hoặc anonymous export default `export default () => { ... }`.
- **Cú pháp chuẩn bắt buộc**:

  ```tsx
  interface MyComponentProps {
    title: string;
  }

  const MyComponent = ({ title }: MyComponentProps) => {
    return (
      <Box>
        <Typography>{title}</Typography>
      </Box>
    );
  };

  export default MyComponent;
  ```

- **Lý do**:
  1. Đồng nhất 100% phong cách viết component xuyên suốt dự án.
  2. Tách biệt rõ ràng phần định nghĩa component và phần export, giúp code nhất quán và tránh hoisting không mong muốn.
  3. Dễ dàng gán kiểu (như `React.FC`) hoặc định nghĩa generic types khi cần mở rộng.
  4. Hỗ trợ hiển thị tên Component rõ ràng trong React DevTools và stack traces khi debug.

### Quy tắc Sử dụng Palette Theme Cho Màu Sắc & Trạng Thái (Theme-First Palette Tokenization)

Nghiêm cấm **hardcode mã màu hex tĩnh** (`#15803D`, `#3B82F6`, `#F97316`...) trực tiếp vào component, badges, status chips, hoặc styles.

- **Luôn bám theo Theme Palette**: Mọi màu sắc cho trạng thái (status chip, indicator, border, background mờ) phải được lấy từ Theme Palette thông qua hàm theme callback trong `sx`:
  ```tsx
  bgcolor: (theme) => {
    const palette = theme.vars?.palette ?? theme.palette;
    return palette.success.main;
  };
  ```
- **Phân loại Variant chuẩn**: Sử dụng hệ thống variant ngữ nghĩa chuẩn (`success`, `primary`, `secondary`, `error`, `neutral`/`action`, `warning`, `info`) ánh xạ tương ứng vào theme tokens để đảm bảo giao diện luôn hiển thị đồng bộ và tương thích 100% với cả Light Mode lẫn Dark Mode.

### Quy tắc Tập Trung Helpers & Utilities Chung (`src/base/utils/`)

Mọi hàm xử lý logic chung, định dạng dữ liệu (date, currency, number, string) phải được đặt tập trung trong thư mục `src/base/utils/` và export qua `src/base/utils/index.ts`.

- **Không viết hàm format cục bộ**: Tuyệt đối không tự viết các hàm format riêng lẻ (như `formatDateRange`, `formatCurrency`...) bên trong các file component.
- **Có tham số mặc định rõ ràng**: Các hàm tiện ích phải thiết kế linh hoạt với giá trị mặc định chuẩn dự án (ví dụ: `formatDate(date, format = 'DD-MM-YYYY')`, `formatDateRange(start, end, format = 'DD-MM-YYYY', separator = ' – ')`).
- Giúp dễ bảo trì, tái sử dụng trên toàn bộ codebase và dễ dàng viết unit test độc lập.

### Quy tắc Thiết Kế Base-First & Tối Đa Hóa Tái Sử Dụng (Base-First & Reusability Rule)

Trước khi tạo bất kỳ UI component, dialog, menu thao tác, hay logic xử lý nào ở tầng Feature, luôn xem xét: _"Cái này có thể trừu tượng hóa thành Base để dùng lại được không?"_.

- **Đưa vào `src/base/`**: Bất kỳ pattern nào có tính chất lặp lại hoặc có thể tái sử dụng trong tương lai (như `AppConfirmDialog`, `AppDialog`, `AppActionMenu`, popup scaffolds, helper format, custom hooks chung...) **bắt buộc phải đưa vào `src/base/`** (`src/base/components/ui/`, `src/base/hooks/`, `src/base/utils/`) và export tập trung qua `index.ts`.
- **Tuyệt đối không viết rời rạc**: Nghiêm cấm viết lặp lại cùng một cấu trúc (scaffold) ở nhiều feature khác nhau (ví dụ: không tự dựng lại modal với `DialogTitle`, `DialogContent`, `DialogActions`, icon cảnh báo và nút Hủy/Xác nhận ở nhiều nơi; thay vào đó tạo `AppConfirmDialog` ở base và các feature chỉ việc truyền props).
- **Tầng Feature chỉ làm nghiệp vụ**: Các file trong `src/features/` chỉ tập trung kết nối API và truyền dữ liệu/callback vào Base Components.

### Quy tắc Duy Trì & Cập Nhật Tài Liệu Markdown Liên Tục (Continuous Markdown Synchronization)

Mỗi khi có bất kỳ thay đổi cần thiết nào về:

1. Kiến trúc hệ thống hoặc luồng dữ liệu (BFF, Gateway, Backend APIs, Cookies, Token).
2. Quy tắc lập trình mới, quy ước đặt tên hoặc cấu trúc thư mục được thống nhất với người dùng.
3. Tiến độ dự án (các bước đã hoàn thành và các task tiếp theo).

**Bắt buộc phải cập nhật ngay vào tài liệu markdown (`AGENTS.md`, `walkthrough.md`)**:

- Giúp lưu giữ ngữ cảnh đầy đủ, không bị quên hoặc vi phạm quy tắc khi chuyển giao qua các phiên làm việc tiếp theo.
- Luôn đọc lại file markdown trước khi bắt tay vào triển khai bất kỳ module mới nào.

### Quy tắc Chuẩn Hóa Đa Ngôn Ngữ VNI / ENG (Internationalization & Localization Standard)

Dự án sử dụng thư viện `next-intl` để hỗ trợ đa ngôn ngữ đầy đủ với hai tùy chọn chính: **VNI** (`vi` - Tiếng Việt) và **ENG** (`en` - Tiếng Anh). Nút chuyển đổi ngôn ngữ nằm tại TopBar (`AppPreferences.tsx`) và lưu trữ locale qua cookie `trip-budget-locale`.

**Nghiêm cấm tuyệt đối việc hardcode text hiển thị (UI strings) trực tiếp trong file mã nguồn**:

1. **Không có ngoại lệ**: Toàn bộ chuỗi văn bản người dùng nhìn thấy (tiêu đề trang, nhãn nút, label/placeholder input, options dropdown, cột bảng dữ liệu, text phân trang, thông báo toast, lỗi validation, tên danh mục, chip trạng thái...) **bắt buộc phải lấy từ từ điển thông qua hook `useTranslations`**.
2. **Đồng bộ 1:1 giữa hai từ điển**: Mọi key mới được định nghĩa phải tồn tại đồng thời ở cả hai file:
   - `messages/vi.json` (Bản địa hóa tiếng Việt - VNI)
   - `messages/en.json` (Bản địa hóa tiếng Anh - ENG)
3. **Quy ước đặt namespace và key**:
   - Phân cấp namespace theo domain/tính năng rõ ràng: `preferences`, `topBar`, `sidebar`, `trip`, `myTrips`, `expense`, `profile`, `validation`...
   - Tên key đặt theo kiểu `camelCase` mô tả đúng ngữ nghĩa (ví dụ: `pageTitle`, `addExpense`, `deleteConfirm`, `totalBudgetLabel`).
4. **Cách sử dụng chuẩn trong component**:

   ```tsx
   import { useTranslations } from 'next-intl';

   export default function MyComponent() {
     const t = useTranslations('expense');
     return <Typography>{t('pageTitle')}</Typography>;
   }
   ```

5. **Tham số hóa chuỗi linh hoạt**: Đối với các thông báo chứa dữ liệu động (số tiền, tên đối tượng, phân trang), sử dụng interpolation cú pháp `{variable}`:
   - Trong JSON: `"deleteConfirm": "Bạn có chắc chắn muốn xóa {title} trị giá {amount}?"`
   - Trong component: `t('deleteConfirm', { title: item.title, amount: formatCurrency(...) })`
6. **Định dạng tiền tệ và ngày tháng**: Luôn truyền đơn vị tiền tệ (`currency`) hoặc định dạng chuẩn qua `formatCurrency(amount, currency)` và `formatDate(date, 'DD/MM/YYYY')` từ `src/base/utils/`.

## 8. Current frontend direction

The static Login UI has been developed or discussed with:

- a travel illustration/brand panel;
- email and password inputs;
- password visibility toggle;
- remember-me checkbox;
- forgot-password link;
- submit button;
- register link;
- responsive MUI layout.

The next authentication implementation should be incremental:

1. Inspect current Login component and shared UI components.
2. Split static/server and interactive/client boundaries if needed.
3. Add manual validation with field-specific errors.
4. Add the shared Axios base/client and normalized API error type.
5. Add a typed BFF Login route.
6. Connect a feature `useLogin` hook, composing a shared request hook only when the abstraction is justified.
7. Store tokens securely using the agreed HttpOnly-cookie design.
8. Add authenticated BFF calls to Spring Boot.
9. Add refresh handling.
10. Add logout and route protection (configured via `src/middleware.ts` to redirect unauthenticated users to `/login` and authenticated users to `/overview`).
11. Test browser cookies, Redis keys, refresh rotation, and revoked sessions.

Axios is the selected request library, but do not jump straight to a refresh interceptor before the BFF cookie contract and refresh behavior are defined.

### Route protection and Middleware

Route protection is implemented at the Edge/Server level using Next.js Middleware (`src/middleware.ts`):

- **Protected routes**: All standard application paths (`/`, `/overview`, `/expenses`, `/settlement`, `/scan`, `/ai`, `/demo`, etc.) require authentication.
- **Public routes**: `/login` (and `/register`, `/forgot-password` when added).
- **Unauthenticated access**: Any request to a protected route without valid auth cookies (`access_token`, `refresh_token`, `auth_token`, `session_token`) is immediately redirected to `/login`.
- **Authenticated access**: A request to `/login` from an already authenticated user is redirected to `/overview`.
- **Root path (`/`)**: Redirects to `/overview` if authenticated, or `/login` if unauthenticated.
- **Static assets & APIs**: Excluded from redirection via the middleware `matcher`.

## 9. Manual validation direction

The user chose manual validation for now instead of requiring Zod.

Validation should:

- normalize email using `trim()` and usually lowercase it;
- show individual field errors;
- prevent submit when invalid;
- clear or update a field error when the user corrects that field;
- disable repeated submits while loading;
- distinguish validation errors from server/API errors;
- preserve accessibility through labels, helper text, and focus behavior.

Do not rely only on HTML `required` if the project needs consistent custom messages.

## 10. Git safety

The repository previously experienced confusion involving:

- a Git repository nested inside another repository;
- an embedded `tripbudget-identity` Git repository;
- branch names `master` versus `main`;
- remote history being different from local history;
- generated `target/` files appearing in Git status;
- source files being lost during merge/repository restructuring.

Before Git mutations:

1. Run `git status`.
2. Confirm repository root with `git rev-parse --show-toplevel`.
3. Inspect branches and remotes.
4. Check for nested `.git` directories when relevant.
5. Do not force-push, delete `.git`, reset, or remove files without explicit confirmation.
6. Preserve unrelated changes.
7. Ensure generated folders such as Java `target/` and Next.js `.next/` are ignored.

Do not recommend `--force` casually. If remote replacement is explicitly desired, explain `--force-with-lease`, its risk, and verify the exact branch first.

### Multi-Repository Workspace & VS Code "Accept All" Handling

The root folder `/home/hanbiro/lou` contains two independent Git repositories:

1. `trip-budget` (Backend Monorepo)
2. `trip-budget-web` (Frontend Next.js App)

**When clicking "Accept All" or "Stage All" in VS Code**:

- VS Code prompts with a QuickPick dropdown: `Choose a repository: [trip-budget] or [trip-budget-web]`.
- **Action**: Pick the first repository (`trip-budget`), and then if prompted or for remaining changes, accept `trip-budget-web`.
- **CAUTION**: Do NOT hit `Escape`, cancel, or click "Refresh" while the prompt is active, as cancelling mid-write truncates `.git/index` to 0 bytes (`fatal: .git/index: index file smaller than expected`).
- **One-click recovery / Stage**:
  - Run `/home/hanbiro/lou/fix-git.sh` or VS Code Task `Git: Fix Corrupted Index`.
  - To stage both simultaneously: Run VS Code Task `Git: Stage All (Both Repos)` or `git -C trip-budget add -A && git -C trip-budget-web add -A`.

## 11. Implementation workflow for every task

Follow this sequence:

### Step 1 — Inspect

- Read relevant files.
- Check framework/package versions.
- Find existing conventions.
- Check Git status before edits.

### Step 2 — Explain the plan

Briefly state:

- what will be changed;
- why;
- which files are affected;
- what will not be changed.

### Step 3 — Implement narrowly

- Reuse existing components and theme tokens.
- Keep Server Components by default.
- Add client boundaries only where necessary.
- Avoid premature abstractions.
- Do not overwrite unrelated user code.

### Step 4 — Verify

Use relevant checks, for example:

```bash
npm run lint
npm run build
npm run test
./mvnw test
./mvnw spring-boot:run
```

Only run commands that exist in the inspected project. If a command fails because of an existing unrelated issue, explain that precisely.

For authentication, test the actual flow:

```text
register → login → protected endpoint → refresh → protected endpoint → logout
```

Also verify:

- cookies in browser DevTools;
- cookie path/domain/SameSite/Secure behavior;
- Redis session key existence and TTL;
- refresh rotation behavior;
- old refresh/session rejection after logout;
- Spring Boot accepts a valid NestJS access JWT;
- Spring Boot rejects expired, malformed, or revoked sessions.

### Step 5 — Report

State:

- files changed;
- behavior implemented;
- verification performed;
- remaining limitations;
- the single most logical next step.

## 12. Rules for code explanations

When providing code, explain important constructs such as:

- `'use client'` and client boundaries;
- `ReactNode`;
- destructuring and rest props;
- `Omit`, union types, and generics;
- `sx`, theme callbacks, and breakpoint objects;
- `Box` versus `Stack`;
- flex container versus flex item;
- `minWidth: 0` and `minHeight: 0` in Flexbox;
- `Pageable`, `Page<T>`, repository derived queries;
- `@Transactional` boundaries;
- entity behavior versus repository persistence;
- JWT claims and Redis session lookups;
- HttpOnly cookie behavior and why browser JavaScript cannot read it.

Do not say a pattern is “best practice” without explaining the concrete benefit for this project.

## 13. First action when this prompt is used

Start by asking for or inspecting the actual repository/project path. Then provide a short state report:

```text
- What currently exists
- What differs from this context
- What is incomplete
- Recommended immediate next step
```

If the user has already supplied a specific task, do not block on a broad questionnaire. Inspect the relevant files and proceed within that task's scope.

## 14. Current project progress & next tasks

### Completed steps:

1. Giao diện Login với validation thủ công đầy đủ (email regex, password presence, focus & field errors).
2. Shared Axios browser client (`src/base/api/axios-client.ts`), normalized error types (`src/base/api/api-error.ts`, `types.ts`), và reusable mutation hooks (`src/base/hooks/use-mutation-post.ts`, `use-query-get.ts`).
3. Next.js BFF Login Route Handler (`src/app/api/auth/login/route.ts`) tích hợp với NestJS Identity Service (`POST /api/auth/login`), thiết lập HttpOnly cookies (`access_token`, `refresh_token`) an toàn.
4. Hook `useLogin` (`src/features/auth/hooks/useLogin.ts`) kết nối với Login form và xử lý redirect về `/overview` khi thành công.
5. Edge Route Protection với Next.js Middleware (`src/middleware.ts`) kiểm tra HttpOnly cookies (`access_token`, `refresh_token`,...).
6. Next.js BFF Trip Route Handlers (`src/app/api/trip/my-trips/route.ts`, `src/app/api/trip/create/route.ts`) gắn `access_token` từ cookie gọi sang Spring Boot `TripController` (`GET /api/trip/my-trips`, `POST /api/trip/create`).
7. Tích hợp Trip Context (`TripContext.tsx`), custom hooks (`useMyTrips`, `useCreateTrip`), popup tạo chuyến đi (`CreateTripDialog`), tự động nhận diện và hiển thị chuyến đi đang diễn ra (`IN_PROGRESS`), hỗ trợ dropdown chuyển đổi chuyến đi và nút tạo mới ở Sidebar & TopBar.
8. Trang danh sách toàn bộ chuyến đi "My Trips" (`/trips`) hiển thị dưới dạng bảng dữ liệu có phân trang (`PageResponse<Trip>`), tích hợp menu Sidebar "Chuyến đi", tuân thủ nghiêm ngặt quy tắc "1 Component / 1 File" (`src/features/trip/components/my-trips/`).
9. Next.js BFF Logout Route Handler (`src/app/api/auth/logout/route.ts`) tích hợp với NestJS Identity (`POST /api/auth/logout`), hủy session Redis, xóa sạch HttpOnly cookies (`access_token`, `refresh_token`), và hook `useLogout` tự động điều hướng về `/login`.
10. Menu người dùng tại `SidebarUser` (`SidebarUserMenu.tsx`) tích hợp Popup Profile (`ProfileDialog.tsx`) xem & chỉnh sửa thông tin cá nhân (Họ tên, Email, SĐT, Role, Bio, Avatar) tái sử dụng toàn bộ UI primitives có sẵn (`AppTextField`, `AppTextArea`, `AppButton`, `AppToast`).
11. NestJS Identity Service (`tripbudget-identity`) đã cập nhật trả về đầy đủ thông tin User (`id`, `email`, `name`, `avatarUrl`, loại trừ `password` và `status`) tại endpoint `POST /api/auth/login` và bổ sung endpoint `GET /api/auth/me` để lấy thông tin profile người dùng hiện tại qua token.
12. Tích hợp User Profile toàn cục (`UserContext.tsx`, `useCurrentUser.ts`, helper `getUserInitials`), tự động fetch thông tin người dùng từ BFF `GET /api/auth/me`, hiển thị tên thật, email thật, avatar initials trên `SidebarUser` và form `ProfileDialog`.
13. Xây dựng bộ Base UI Primitives dùng chung (`AppConfirmDialog`, `AppDialog`, `AppActionMenu`, `AppLoadingOverlay`) theo quy tắc **Base-First & Reusability**. Hoàn thiện **Module Quản Lý Chuyến Đi** tích hợp với Spring Boot `TripController`: BFF routes (`GET /api/trip/[id]`, `PUT /api/trip/[id]`, `PUT /api/trip/delete/[id]`), gộp các mutation hooks (`useCreateTrip`, `useUpdateTrip`, `useDeleteTrip`) tập trung trong file [`useTripMutation.ts`](file:///home/hanbiro/lou/trip-budget-web/src/features/trip/hooks/useTripMutation.ts), hook chi tiết `useTripDetail`, popup chỉnh sửa (`EditTripDialog.tsx`, `EditTripForm.tsx`), popup xác nhận xóa (`DeleteTripDialog.tsx`), và menu thao tác dòng (`TripTableRow.tsx`, `TripTable.tsx`, `MyTrips.tsx`).
14. Triển khai hoàn chỉnh **Cơ chế Tự Động Làm Mới Token (Silent Token Refresh)**:
    - Đồng bộ thời hạn: `accessToken` (15 phút), cookie `access_token` (15 phút), `refreshToken` và Redis Session (30 ngày), cookie `refresh_token` (30 ngày).
    - Cập nhật NestJS Identity: `signOptions: { expiresIn: '15m' }`, `refreshTtlSeconds: 30 ngày`, Token Rotation tự động cấp secret mới và cập nhật hash trong Redis.
    - Next.js BFF: Route Handler `POST /api/auth/refresh/route.ts` nhận refresh cookie, kết nối NestJS và set lại cặp cookies mới trên trình duyệt.
    - Axios Client (`src/base/api/axios-client.ts`): Bổ sung 401 Response Interceptor với cơ chế hàng đợi bất đồng bộ (`failedQueue`) xử lý request đồng thời, tự động refresh ngầm và retry request cũ liền mạch, xóa cookie điều hướng về `/login` nếu phiên hết hạn.

15. Triển khai hoàn chỉnh **Module Quản lý Chi tiêu & Ngân sách (Expenses & Budgeting - `/expenses`)** xuyên suốt toàn bộ hệ thống:
    - **Spring Boot BaseEntity & Flyway Migration (`tripbudget-core`)**:
      - Tạo `BaseEntity.java` (`@MappedSuperclass` với `id`, `isDel`, `createdAt`, `updatedAt`, `@PrePersist`, `@PreUpdate`, `markDeleted()`, `restore()`), refactor `TripEntity` và `TripMemberEntity` dùng chung.
      - Tạo `V2__create_expenses_and_budgets.sql` (bổ sung `is_del` cho trips & trip_members; tạo `budgets`, `category_budgets`, `expenses`, `expense_splits`).
    - **Backend Spring Boot 3 (`com.tripbudget.tripbudget_core.expense`)**:
      - Entities kế thừa `BaseEntity`: `BudgetEntity`, `CategoryBudgetEntity`, `ExpenseEntity`, `ExpenseSplitEntity`.
      - Enums: `ExpenseCategory`, `SplitType`, `ExpenseStatus`.
      - Repositories: `ExpenseRepository`, `ExpenseSplitRepository`, `BudgetRepository`.
      - Services: `ExpenseService` (thuật toán chia tiền EQUAL/EXACT/PERCENTAGE/SHARE, tự động bù số dư lẻ vào Payer, kiểm tra thành viên), `BudgetService` (tính toán hạn mức, chi tiêu thực tế, % tiêu hao, breakdown theo danh mục).
      - Controller: `ExpenseController` (`/trip/{tripId}/expenses`, `/trip/{tripId}/expenses/summary`, `/trip/{tripId}/expenses/{expenseId}`, `/trip/{tripId}/budget`).
      - Build thành công (`mvn compile -o` -> BUILD SUCCESS).
    - **Next.js BFF Handlers (`src/app/api/trip/[id]/`)**:
      - `expenses/route.ts` (GET phân trang & POST tạo khoản chi).
      - `expenses/summary/route.ts` (GET báo cáo ngân sách).
      - `expenses/[expenseId]/route.ts` (GET, PUT, DELETE khoản chi).
      - `budget/route.ts` (POST thiết lập ngân sách tổng & danh mục).
    - **Base UI Primitives & Utilities (`src/base/`)**:
      - `currency.ts`: `formatCurrency`, `formatNumber`, `formatNumberInput` (định dạng số tiền tự động chèn dấu phẩy hàng nghìn kiểu `1,000,000`), `parseNumberInput` (phân tích chuỗi số có dấu phẩy thành raw number).
      - `AppNumberInput.tsx`: Component input nhập số chuẩn hóa, tự động format hiển thị kiểu `1,000,000` theo thời gian thực (realtime typing), bảo toàn vị trí con trỏ (cursor tracking), hỗ trợ phím Backspace thông minh, tích hợp `currencySuffix` (`VND`, `USD`) tại endAdornment, trả về `rawString` và `numericValue` cho form cha để ngăn chặn lỗi `NaN`.
      - `AppSelect.tsx`: Dropdown chọn chuẩn hoá hỗ trợ icons.
      - `AppCategoryChip.tsx`: Chip danh mục với màu sắc và icon trực quan.
      - `AppCard.tsx`: Bổ sung prop `layout?: 'default' | 'row'` (mặc định `'default'`), dùng `display: 'block'` thay vì ép cứng lưới 5 cột, loại bỏ tình trạng vỡ layout khi chứa nhiều phần tử con.
    - **Feature Expense Frontend (`src/features/expense/`)**:
      - Custom Hooks: `useTripExpenses`, `useTripBudgetSummary`, `useExpenseMutation` (`useCreateExpense`, `useUpdateExpense`, `useDeleteExpense`, `useSetBudget`).
      - Components tuân thủ nghiêm ngặt **1 Component / 1 File** và quy tắc layout (`AGENTS.md`):
        - Container owns spacing: Loại bỏ toàn bộ `m`, `mt`, `mb`, `ml`, `mr`, `mx`, `my` trên các phần tử con; mọi khoảng cách do `<Stack spacing={...}>` hoặc `gap` cha quản lý.
        - Flexbox over CSS Grid: Chuyển toàn bộ CSS Grid sang Flexbox (`display: 'flex'`, `flexWrap: 'wrap'`, `flex: 1`, `minWidth: 0`), không dùng `position: relative/absolute`.
        - Explicit pixel units: Chuẩn hoá `px` (font chữ `14px`, `12px`, `24px`, bo góc `16px`, `12px`, `20px`), đồng bộ toàn bộ icon sang `*RoundedIcon`.
        - Đồng bộ thiết kế với `MyTrips.tsx` & `TripTable.tsx`: Nền trang `action.hover`, khung bảng bo viền `borderRadius: '16px'`, `border: 1`, `borderColor: 'divider'`, `TableHead` nền xám nhẹ `action.hover` chữ in hoa bold 12px, cell padding `py: 2`, và Skeleton loading rows.
        - Chi tiết các components:
          - `BudgetMetricsCards.tsx` (3 thẻ metric: Tổng ngân sách, Đã chi, Số dư còn lại; bố cục top/bottom cân đối với `contentSx`, chống gãy chữ nút bấm, Flexbox 3 cột responsive).
          - `BudgetProgressBar.tsx` (Thanh tiến độ cảnh báo ngân sách).
          - `CategorySpendingList.tsx` (Phân bổ chi tiêu theo từng danh mục dạng Flexbox wrap).
          - `ExpenseTable.tsx` & `ExpenseTableRow.tsx` (Bảng chi tiêu chi tiết tràn viền bo 16px, Skeleton rows khi loading, trạng thái rỗng căn giữa).
          - `AddExpenseDialog.tsx` & `AddExpenseForm.tsx` (Form thêm khoản chi dạng Flexbox 50/50, icons Rounded, không margin con).
          - `EditExpenseDialog.tsx` & `EditExpenseForm.tsx` (Form chỉnh sửa khoản chi Flexbox 50/50, icons Rounded).
          - `DeleteExpenseDialog.tsx` (Xác nhận xóa với Stack spacing).
          - `SetBudgetDialog.tsx` & `SetBudgetForm.tsx` (Form thiết lập hạn mức tổng và hạng mục dạng Flexbox wrap).
          - `ExpenseOverview.tsx` (Layout tổng quan chuẩn hoá Stack spacing, đồng bộ header với `MyTripsHeader`).
      - Trang `/expenses` render `ExpenseOverview`.
      - Kiểm thử hoàn toàn: `npx tsc --noEmit` -> 0 errors, `npm run lint` -> 0 errors, 0 warnings.
16. **Chuẩn hóa Đa Ngôn Ngữ VNI / ENG Toàn Diện Cho Module Expense (`/expenses`)**:
    - Bổ sung quy chuẩn bắt buộc i18n vào `AGENTS.md`: Cấm 100% hardcode text hiển thị, đồng bộ 1:1 giữa `messages/vi.json` và `messages/en.json`, dùng `useTranslations`.
    - Thêm trọn bộ namespace `"expense"` vào `messages/vi.json` và `messages/en.json` (tiêu đề trang, metrics KPI, tiến độ ngân sách, danh sách danh mục, bảng chi tiêu, menu hành động, phân trang, form thêm/sửa, dialog xóa/ngân sách, toast thông báo).
    - Cập nhật `AppCategoryChip.tsx`: Hỗ trợ dịch tên danh mục qua `useTranslations('expense.categories')`, đổi toàn bộ icon sang `*RoundedIcon`, chuẩn hoá `fontSize: '12px'`.
    - Chuyển đổi toàn bộ 10 components trong `src/features/expense/components/` sang `useTranslations('expense')`, hỗ trợ gạt tức thì giữa `VNI` và `ENG` trên TopBar.
17. **Chuẩn Hóa Quy Ước Lấy Người Dùng Đăng Nhập (`@CurrentUser` / `currentUserId`) Xuyên Suốt Backend Core**:
    - Chuẩn hóa kiến trúc tiêm người dùng: Sử dụng custom annotation `@CurrentUser CurrentUserDto user` (dựa trên `@AuthenticationPrincipal` với SpEL khởi tạo `CurrentUserDto` từ `Jwt` subject và `sid`).
    - Quy chuẩn hóa Controller: Tuyệt đối cấm nhận `userId` từ body/query/params để định danh; mọi endpoint đều tiêm `@CurrentUser CurrentUserDto user` và khai báo tường minh `Long currentUserId = user.id();` trước khi truyền xuống Service.
    - Đồng bộ `TripController` & `ExpenseController`: Dọn dẹp mã cũ và comment trong `TripController`, đồng bộ hóa toàn bộ 7 endpoints của `ExpenseController` theo mẫu chuẩn.
    - Quy chuẩn hóa Service: Nhận `currentUserId` và kiểm tra quyền hạn thành viên chuyến đi qua `existsByTrip_IdAndUserIdAndStatus` (`ACTIVE`), ném lỗi 403 Forbidden nếu không có quyền và 404 Not Found nếu chuyến đi không tồn tại/đã bị xóa mềm.
    - Ghi nhận đầy đủ vào Mục 6 của `AGENTS.md` làm tiêu chuẩn kỹ thuật bắt buộc cho toàn bộ dự án.
18. **Triển Khai Hoàn Chỉnh Module Quản Lý Thành Viên Chuyến Đi (Trip Members & Invitations)**:
    - **Backend Spring Boot Core (`tripbudget-core`)**:
      - Tạo Entity chỉ đọc `UserEntity` (`@Immutable`) ánh xạ bảng `public.users` (`id`, `email`, `name`, `avatar_url`, `status`) và `UserRepository` để tra cứu người dùng qua email và nạp danh sách profile mà không tạo quan hệ Foreign Key DDL xuyên service.
      - Nâng cấp domain methods cho `TripMemberEntity`: `addDirectMember`, `updateRole`, `updateStatus`, `remove`, `leave`, `reactivate`.
      - Mở rộng `TripMemberRepository` với các query lọc `isDel == false`.
      - DTOs: `InviteMemberRequest`, `UpdateMemberRoleRequest`, `TripMemberResponse`.
      - `TripMemberService`: Xác thực quyền hạn (`OWNER` có quyền đổi vai trò và xóa thành viên; `OWNER` và `EDITOR` có quyền mời; thành viên không phải owner có quyền tự rời nhóm `leaveTrip`).
      - `TripMemberController`: Tuân thủ chuẩn mực `@CurrentUser CurrentUserDto user` và `Long currentUserId = user.id();`.
    - **Next.js BFF Handlers (`src/app/api/trip/[id]/members/`)**:
      - `route.ts` (GET danh sách thành viên, POST mời thành viên mới).
      - `[memberId]/route.ts` (PUT cập nhật vai trò, DELETE xóa thành viên).
      - `leave/route.ts` (POST rời chuyến đi).
    - **Base & Feature Frontend Web (`src/features/trip/`)**:
      - Types: `member.types.ts` (`TripMember`, `TripMemberRole`, `TripMemberStatus`,...).
      - Custom Hooks: `useTripMembers`, `useInviteMember`, `useUpdateMemberRole`, `useRemoveMember`, `useLeaveTrip`.
      - Components (1 Component / 1 File, Flexbox, Không margin con):
        - `RoleBadge.tsx`: Chip vai trò màu sắc đặc trưng và icon Rounded.
        - `TripMemberRow.tsx`: Dòng từng thành viên với Avatar initials (`getUserInitials`), Email, Name, Role badge, và menu hành động `AppActionMenu`.
        - `TripMemberList.tsx`: Danh sách thành viên cuộn độc lập, Skeleton loading và Empty state.
        - `InviteMemberForm.tsx`: Form nhập email và chọn vai trò, validation email regex.
        - `EditMemberRoleDialog.tsx`: Dialog chọn vai trò mới cho thành viên.
        - `TripMembersDialog.tsx`: Hộp thoại quản lý tổng thể với đầy đủ toast và dialog xác nhận xóa/rời nhóm.
        - `TripMembersHost.tsx`: Host component toàn cục đặt trong `AppShell.tsx`.
    - **Tích Hợp Sâu Xuyên Suốt**:
      - `AppTopBar.tsx`: Nút "Mời thành viên" mở trực tiếp `TripMembersDialog` cho chuyến đi đang hoạt động.
      - `ActiveTripBanner.tsx`: Nút "Thành viên" mở popup quản lý thành viên.
      - `AddExpenseForm.tsx` & `AddExpenseDialog.tsx`: Tự động nạp danh sách `activeMembers` cho phép chọn "Người thanh toán" (`payerId`) thực tế trong chuyến đi.
    - **Bản địa hóa 100% VNI / ENG**:
      - Bổ sung trọn bộ từ điển `"members"` vào `messages/vi.json` và `messages/en.json`.
    - **Kiểm thử chất lượng**:
      - `mvn compile -q` -> 0 errors.
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.
19. **Xây Dựng Base Component Dùng Chung `AppTable` Đa Năng (Server & Client Filtering/Sorting/Pagination) & Đồng Bộ Hoá i18n**:
    - **Kiến Trúc Base Table (`src/base/components/table/`)**:
      - `types.ts`: Định nghĩa `AppTableColumn<T>`, `ColumnFilterType` (`text`, `select`, `dateRange`, `numberRange`), `ColumnFilterOption`, `TableSortState`, `AppTableProps<T>`, hỗ trợ 2 chế độ `mode?: 'client' | 'server'`.
      - `AppColumnFilterPopover.tsx`: Popover lọc từng cột (text search có phím tắt Enter, dropdown đa lựa chọn với nút Chọn/Bỏ chọn tất cả).
      - `AppColumnHeader.tsx`: Header cột hỗ trợ click đổi chiều Sort (`asc` -> `desc` -> hủy sort), icon badge phễu lọc sáng khi có filter.
      - `AppTablePagination.tsx`: Phân trang đồng bộ giao diện toàn hệ thống với select rowsPerPage.
      - `AppTable.tsx`: Component bảng dữ liệu trung tâm, tự động hiển thị Active Filters Bar, Empty State, Skeleton rows khi loading. Khi `mode="server"` hoặc khi được truyền controlled state (`sort`, `filters`), bảng bỏ qua việc lọc/sắp xếp cục bộ và đẩy toàn bộ params lên trang cha.
    - **Đồng Bộ Hoá 100% Đa Ngôn Ngữ VNI / ENG (`messages/vi.json` & `messages/en.json`)**:
      - Thêm namespace `"table"` với 13 keys: `filterBy`, `filterPlaceholder`, `selectAll`, `deselectAll`, `apply`, `clearFilter`, `clearAll`, `filtering`, `noResultsFound`, `noData`, `sortBy`, `rowsPerPage`, `displayedRows`.
      - Thêm bản dịch trạng thái chuyến đi (`archived`, `cancelled`) và placeholders lọc trong `"myTrips"` và `"expense.table"`.
    - **Áp Dụng Cho Feature Chuyến Đi (`/trips`)**:
      - `useMyTrips`: Truyền `search`, `destination`, `currency`, `status`, `sortBy`, `sortDirection`.
      - BFF `GET /api/trip/my-trips`: Chuyển tiếp toàn bộ search params sang Spring Boot Core.
      - `TripTable.tsx` & `MyTrips.tsx`: Sử dụng `mode="server"` và quản lý state controlled sort/filter, tự động đưa trang về `0` khi filter/sort thay đổi.
    - **Áp Dụng Cho Feature Chi Tiêu (`/expenses`)**:
      - `useTripExpenses`: Truyền `search`, `title`, `category`, `payer`, `splitType`, `sortBy`, `sortDirection`.
      - BFF `GET /api/trip/[id]/expenses`: Chuyển tiếp toàn bộ search params sang Spring Boot Core.
      - `ExpenseTable.tsx` & `ExpenseOverview.tsx`: Sử dụng `mode="server"`, quản lý state controlled sort/filter, quốc tế hóa filter options danh mục (`categories.*`) và phương thức chia tiền (`splits.*`), reset trang về `0` khi điều kiện lọc thay đổi.
    - **Tuân Thủ Tuyệt Đối Bộ Quy Tắc Coding (`AGENTS.md`)**:
      - 1 Component / 1 File, explicit pixel units (`px`), không sử dụng child margins (`m`, `mt`, `mb`, `ml`, `mr`, `mx`, `my`), màu sắc bám sát MUI theme palette.
      - Kiểm thử: `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

20. **Triển Khai Hoàn Chỉnh Server-Side Dynamic Filter, Search & Sort Tại Backend Spring Boot Core (`tripbudget-core`)**:
    - **Kiến trúc Spring Data JPA Specifications**:
      - Bổ sung `JpaSpecificationExecutor<TripEntity>` vào `TripRepository` và `JpaSpecificationExecutor<ExpenseEntity>` vào `ExpenseRepository`.
      - Xây dựng `TripSpecifications` và `ExpenseSpecifications` cung cấp các vị từ Criteria API an toàn (`root.get(...)`, `Subquery`, `cb.like`, `cb.or`, `cb.and`, `root.in(...)`).
    - **Chống SQL Injection & Lỗi Thuộc Tính (Whitelist Sorting)**:
      - Xây dựng `buildSort` kiểm soát nghiêm ngặt các trường cho phép sắp xếp (`name`, `destination`, `startDate`, `endDate`, `baseCurrency`, `status`, `id` cho Trips; `expenseDate`, `title`, `amount`, `category`, `splitType`, `id` cho Expenses), tự động chuyển đổi chiều `ASC`/`DESC` an toàn, ngăn chặn lỗi `PropertyReferenceException`.
    - **Triển khai Module Chuyến đi (`com.tripbudget.tripbudget_core.trip`)**:
      - DTO `TripFilterRequest` nhận: `search`, `name`, `destination`, `currency`, `status`, `sortBy`, `sortDirection`.
      - `TripSpecifications.hasActiveMember(currentUserId)`: Kiểm tra membership của người dùng bằng Criteria Subquery trên `TripMemberEntity` (`status = ACTIVE` và `isDel = false`), kết hợp loại trừ chuyến đi bị xóa mềm (`isDel = false` và `status != DELETED`).
      - `TripController.getMyTrips`: Cập nhật nhận các query params tùy chọn `@RequestParam(required = false)`, tạo `TripFilterRequest` và chuyển giao cho `tripService.getMyTrips`.
    - **Triển khai Module Khoản chi (`com.tripbudget.tripbudget_core.expense` & `user`)**:
      - `UserRepository`: Bổ sung truy vấn `findIdsByKeyword` tìm kiếm User ID theo tên hoặc email (`LOWER(name) LIKE ... OR LOWER(email) LIKE ...`).
      - DTO `ExpenseFilterRequest` nhận: `search`, `title`, `category`, `payer`, `splitType`, `sortBy`, `sortDirection`.
      - `ExpenseService.getTripExpenses`: Tra cứu danh sách User ID khớp với từ khóa `payer` hoặc giải mã HashID; tạo Criteria Predicate `payerId IN (:matchedPayerIds)` hoặc `cb.disjunction()` nếu không tìm thấy user nào khớp từ khóa.
      - `ExpenseController.getTripExpenses`: Cập nhật nhận các query params tùy chọn `@RequestParam(required = false)`, tạo `ExpenseFilterRequest` và chuyển giao cho `expenseService.getTripExpenses`.
    - **Bảo mật & Tính Tương Thích**:
      - Tuyệt đối tuân thủ `@CurrentUser CurrentUserDto user` và `Long currentUserId = user.id();`.
      - Hoàn toàn tương thích ngược: các endpoint vẫn hoạt động bình thường với giá trị mặc định khi không truyền tham số lọc.
    - **Kiểm thử chất lượng**:
      - `./mvnw test-compile -q -o` -> BUILD SUCCESS (0 errors).
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

21. **Triển Khai Toàn Diện Module Quyết Toán & Trả Nợ (Debt Settlement & Balances - `/settlement`)**:
    - **Cơ sở dữ liệu & Migration**:
      - Tạo `tripbudget-core/src/main/resources/db/migration/V3__create_settlements.sql`: Tạo bảng `trip_core.settlements` lưu vết các khoản chuyển khoản/tiền mặt giữa các thành viên, kèm `is_del`, audit columns, và các indexes cần thiết (`idx_settlements_trip_id`, `idx_settlements_payer`, `idx_settlements_payee`, `idx_settlements_settled_at`).
    - **Backend Spring Boot Core (`tripbudget-core`)**:
      - Package: `com.tripbudget.tripbudget_core.settlement`.
      - Entity & Enum: `SettlementEntity` kế thừa `BaseEntity`, `PaymentMethod` (`CASH`, `BANK_TRANSFER`, `OTHER`).
      - DTOs: `CreateSettlementRequest`, `MemberBalanceResponse`, `SuggestedSettlementResponse`, `SettlementResponse`, `TripSettlementSummaryResponse`.
      - Thuật toán Tối Giản Nợ (Greedy Min-Cash-Flow Debt Simplification Algorithm):
        - Tính Net Balance của từng thành viên: $Net = \sum \text{Paid Expenses} + \sum \text{Settlements Given} - \sum \text{Owed Splits} - \sum \text{Settlements Received}$.
        - Phân loại thành nhóm con nợ (Debtors, $Net < 0$) và chủ nợ (Creditors, $Net > 0$).
        - Sử dụng thuật toán 2 con trỏ tham lam ghép cặp con nợ lớn nhất với chủ nợ lớn nhất để giảm số lần chuyển tiền xuống mức tối thiểu (tối đa $N-1$ giao dịch).
      - Xử lý Batch User Info: Truy vấn một lượt danh sách `public.users` bằng `UserRepository.findAllByIdIn`, ghép nối tên, email, avatar vào phản hồi.
      - Controller & Security: `SettlementController` (`GET /api/trip/{tripId}/settlement`, `POST /api/trip/{tripId}/settlement`, `DELETE /api/trip/{tripId}/settlement/{settlementId}`). Tuyệt đối lấy user từ `@CurrentUser CurrentUserDto user` -> `Long currentUserId = user.id();`.
    - **BFF & Frontend Next.js (`trip-budget-web`)**:
      - BFF Route Handlers: `src/app/api/trip/[id]/settlement/route.ts` và `src/app/api/trip/[id]/settlement/[settlementId]/route.ts`.
      - Feature Module (`src/features/settlement/`):
        - Types: `types/index.ts`.
        - Hooks: `useTripSettlement.ts` (`useTripSettlementSummary`, `useCreateSettlement`, `useDeleteSettlement`).
        - Components: `MyBalanceCard.tsx`, `SuggestedSettlementCard.tsx`, `SuggestedSettlementsList.tsx`, `MemberBalancesTable.tsx`, `SettlementHistoryTable.tsx`, `RecordSettlementForm.tsx`, `RecordSettlementDialog.tsx`, `SettlementOverview.tsx`.
        - Page: `src/app/settlement/page.tsx` render `SettlementOverview`.
      - **Quy tắc i18n 100% VNI / ENG Tuyệt Đối**:
        - `messages/vi.json` và `messages/en.json` đồng bộ 1:1 namespace `"settlement"`.
        - Toàn bộ thông báo lỗi (validation errors: `payerRequired`, `payeeRequired`, `samePerson`, `invalidAmount`), thông báo toast, placeholders, văn bản fallback đều phải lấy qua `useTranslations`, cấm tuyệt đối hardcode bất kỳ chuỗi tiếng Việt/tiếng Anh nào trong code logic hay JSX.
    - **Tuân thủ quy tắc kiến trúc & UI**:
      - 1 Component / 1 File, Flexbox trên CSS Grid, đơn vị pixel rõ ràng (`px`), không sử dụng child margins (`m`, `mt`, `mb`...), sử dụng theme tokens.
      - Kiểm thử:
        - Backend: `./mvnw test-compile -q -o` -> BUILD SUCCESS (0 errors).
        - Frontend: `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

22. **Chuẩn Hóa Toàn Bộ Khai Báo React Components & Hooks Sang Const Arrow Function & Export Default**:
    - **Quy chuẩn bắt buộc**: Toàn bộ React components (Pages, Layouts, Features, Base UI Primitives, Tables) và custom hooks trong dự án bắt buộc được khai báo theo mẫu `const ComponentName = (props: Props) => { ... }; export default ComponentName;` ở cuối file. Tuyệt đối nghiêm cấm dùng `export default function` hoặc `export default async function`.
    - **Cập nhật tài liệu**: Bổ sung chi tiết quy tắc "Quy tắc Khai Báo Component Dạng Const Arrow Function & Export Default" vào Mục 7 của `AGENTS.md` làm tiêu chuẩn kỹ thuật bắt buộc cho mọi yêu cầu phát triển tiếp theo.
    - **Refactor Toàn Bộ 100% Source Code (92 Files)**:
      - App Router (`src/app/`): `layout.tsx`, `ai/page.tsx`, `demo/page.tsx`, `expenses/page.tsx`, `overview/page.tsx`, `scan/page.tsx`, `settlement/page.tsx`, `trips/page.tsx`.
      - Base Layout & Sidebar (`src/base/components/layout/`): `AppShell`, `AppSidebar`, `AppTopBar`, `CreateTripHost`, `GlobalLoadingHost`, `TripMembersHost`, `SidebarBrand`, `SidebarMenu`, `SidebarTripCard`, `SidebarUser`, `SidebarUserMenu`.
      - Base Table & Primitives (`src/base/components/table/` & `ui/`): `AppTable`, `AppColumnHeader`, `AppColumnFilterPopover`, `AppTablePagination`, `AppButton`, `AppCard`, `AppDialog`, `AppConfirmDialog`, `AppNumberInput`, `AppSelect`, `AppTextField`, `AppTextArea`, `AppToast`, `AppLoadingOverlay`, `AppCategoryChip`, `AppActionMenu`, `AppLinearProgress`.
      - Base Hooks & Providers: `useQueryGet`, `useMutationPost`, `useMutationPut`, `useMutationDelete`, `useMutationRequest`, `AppThemeProvider`.
      - Feature Chuyến Đi (`src/features/trip/`): Toàn bộ components quản lý chuyến đi (`MyTrips`, `TripTable`, `TripTableRow`, `TripStatusChip`, `TripMembersDialog`, `ActiveTripBanner`, `Overview`...), và hooks `useMyTrips`, `useTripDetail`, `useTripMutation`.
      - Feature Chi Tiêu (`src/features/expense/`): Toàn bộ components ngân sách (`BudgetMetricsCards`, `ExpenseTable`, `AddExpenseDialog`, `ExpenseOverview`...), và hooks `useTripExpenses`, `useTripBudgetSummary`, `useExpenseMutation`.
      - Feature Quyết Toán (`src/features/settlement/`): Toàn bộ components quyết toán (`MyBalanceCard`, `SuggestedSettlementCard`, `MemberBalancesTable`, `SettlementHistoryTable`, `RecordSettlementDialog`, `SettlementOverview`...).
      - Feature User & Auth: `ProfileDialog`, `ProfileForm`, `useCurrentUser`, `useLogin`, `useLogout`.
    - **Kiểm thử chất lượng**: `npx tsc --noEmit` -> 0 errors, `npm run lint` -> 0 errors, 0 warnings. Không còn bất kỳ file nào tồn tại cú pháp cũ `export default function`.

23. **Đồng Bộ Dữ Liệu Chuyến Đi Realtime & Tự Động Tính Tổng Ngân Sách Dự Kiến (Realtime Trip Sync & Auto Budget Calculation)**:
    - **Vấn đề 1 — Tạo Trip Tự Động Reset List Không Cần Reload Trình Duyệt**:
      - _Nguyên nhân_: `CreateTripDialog` chỉ gọi `refetchTrips()` trên instance nội bộ của `TripProvider`, trong khi trang danh sách chuyến đi (`MyTrips.tsx`) sở hữu instance `useMyTrips` độc lập nên không nhận được trigger cập nhật, buộc người dùng phải reload trang mới thấy chuyến đi mới.
      - _Giải pháp_: Bổ sung cơ chế Pub/Sub qua `subscribeTrips` và sự kiện đột biến `TripMutationEvent` (`created`, `updated`, `deleted`, `general`) trong `TripContext`. Khi tạo mới trip thành công, sự kiện `'created'` được phát ra; `MyTrips` tự động đưa trang về `page 0`, xóa bộ lọc (`filters = {}`), hủy sort (`sort = null`) và kích hoạt `refetch()` ngay lập tức để chuyến đi mới nhất lập tức xuất hiện ở đầu bảng mà không cần reload.
      - Đồng thời nâng `size: 100` cho `TripProvider` để sidebar và dropdown chuyển đổi chuyến đi luôn có đầy đủ danh sách.
    - **Vấn đề 2 — Tự Động Tính Tổng Ngân Sách Dự Kiến (`expected`) Khi Nhập Từng Danh Mục**:
      - _Hiện trạng & Yêu cầu_: Ô "Tổng ngân sách dự kiến" (`totalBudget`) trước đó bị tách rời với các ô hạn mức danh mục, yêu cầu nhập thủ công hoặc nhấn nút đồng bộ chỉ khi có cảnh báo. Người dùng muốn khi nhập tiền vào từng danh mục, hệ thống sẽ tự động cộng dồn vào ô tổng ngân sách dự kiến nhưng vẫn cho phép sửa tay tự do ô này.
      - _Giải pháp_: Xây dựng handler `handleCategoryChange` trong `SetBudgetForm.tsx`. Khi người dùng gõ hạn mức ở bất kỳ danh mục nào (`categoryLimits`), hàm tự động tính tổng lũy kế các danh mục và set trực tiếp vào `totalBudget`. Đồng thời giữ nguyên ô `AppNumberInput` của `totalBudget` để người dùng có thể tùy ý điều chỉnh thêm bớt (ví dụ thêm khoản dự phòng rủi ro), thanh tiến độ và các trạng thái phân bổ (`exactAllocated`, `remainingUnallocated`, `isOverAllocated`) cập nhật tức thời theo thời gian thực.
    - **Kiểm thử chất lượng**:
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

24. **Triển Khai Hoàn Chỉnh Backend Module Lập Kế Hoạch & Lịch Trình Chuyến Đi (Trip Itinerary & Planning - Spring Boot Core)**:
    - **Cơ sở dữ liệu & Flyway Migrations (`tripbudget-core`)**:
      - `V3__create_settlements.sql`: Tạo bảng `trip_core.settlements` lưu vết các khoản quyết toán, chuyển tiền giữa các thành viên.
      - `V4__create_trip_plans.sql`:
        - `trip_core.plan_days`: Quản lý các ngày trong chuyến đi (`id`, `trip_id`, `day_number`, `plan_date`, `title`, `note`, `is_del`, timestamps). Ràng buộc duy nhất `uq_plan_days_trip_day (trip_id, day_number)`.
        - `trip_core.plan_activities`: Hoạt động chi tiết trong ngày (`id`, `day_id`, `trip_id`, `title`, `start_time`, `end_time`, `location`, `category`, `estimated_cost`, `status`, `order_index`, `note`, `expense_id`, `is_del`, timestamps).
        - `trip_core.plan_checklists`: Danh mục hành lý & công việc cần chuẩn bị (`id`, `trip_id`, `title`, `category`, `is_completed`, `assignee_id`, `is_del`, timestamps).
    - **Domain Entities & Enums (`com.tripbudget.tripbudget_core.plan`)**:
      - Entities kế thừa `BaseEntity`: `PlanDayEntity`, `PlanActivityEntity`, `PlanChecklistEntity`.
      - Enums: `ActivityCategory` (`FOOD_BEVERAGE`, `TRANSPORTATION`, `SIGHTSEEING`, `ACCOMMODATION`, `SHOPPING`, `ENTERTAINMENT`, `OTHER`), `ActivityStatus` (`PLANNED`, `IN_PROGRESS`, `COMPLETED`, `SKIPPED`), `ChecklistCategory` (`DOCUMENTS`, `CLOTHING`, `ELECTRONICS`, `MEDICAL`, `TASKS`, `OTHER`).
    - **Repositories & DTOs**:
      - Repositories: `PlanDayRepository`, `PlanActivityRepository`, `PlanChecklistRepository`.
      - Requests: `CreatePlanDayRequest`, `UpdatePlanDayRequest`, `CreateActivityRequest`, `UpdateActivityRequest`, `UpdateActivityStatusRequest`, `CreateChecklistRequest`, `UpdateChecklistRequest`.
      - Responses: `PlanDayResponse`, `PlanActivityResponse`, `PlanChecklistResponse`, `TripPlanOverviewResponse`.
    - **Service & Business Logic (`PlanService`)**:
      - Tự động sinh ngày lịch trình (`autoGenerateDays`): Khi người dùng vào xem kế hoạch một chuyến đi lần đầu, hệ thống tự động sinh các `PlanDay` tương ứng từ `startDate` đến `endDate` của chuyến đi (ví dụ 3 ngày: Ngày 1, Ngày 2, Ngày 3).
      - Quản lý hoạt động: Thêm, sửa, đổi trạng thái (`COMPLETED`/`SKIPPED`), đổi thứ tự, liên kết `expenseId` nếu đã chi tiền.
      - Quản lý checklist: Thêm đồ dùng/việc cần làm, toggle trạng thái hoàn thành, gán thành viên phụ trách (batch-lookup user info từ `UserRepository`).
    - **Controller & REST Endpoints (`PlanController`)**:
      - Đường dẫn gốc: `/trip/{tripId}/plan`.
      - Bảo mật: 100% tuân thủ tiêm `@CurrentUser CurrentUserDto user` $\rightarrow$ `Long currentUserId = user.id();` và mã hóa ID qua `HashidsService`.
      - 13 REST Endpoints đầy đủ:
        - `GET /trip/{tripId}/plan`: Lấy tổng quan lịch trình (các ngày, hoạt động và checklists).
        - `POST /trip/{tripId}/plan/days`: Thêm ngày.
        - `PUT /trip/{tripId}/plan/days/{dayId}`: Sửa thông tin ngày.
        - `DELETE /trip/{tripId}/plan/days/{dayId}`: Xóa ngày (kèm xóa các hoạt động).
        - `POST /trip/{tripId}/plan/days/{dayId}/activities`: Thêm hoạt động vào ngày.
        - `PUT /trip/{tripId}/plan/activities/{activityId}`: Sửa hoạt động (hỗ trợ chuyển ngày).
        - `PATCH /trip/{tripId}/plan/activities/{activityId}/status`: Cập nhật trạng thái hoạt động.
        - `DELETE /trip/{tripId}/plan/activities/{activityId}`: Xóa hoạt động.
        - `GET /trip/{tripId}/plan/checklists`: Lấy danh sách việc chuẩn bị.
        - `POST /trip/{tripId}/plan/checklists`: Thêm mục cần chuẩn bị.
        - `PUT /trip/{tripId}/plan/checklists/{checklistId}`: Sửa mục checklist.
        - `PATCH /trip/{tripId}/plan/checklists/{checklistId}/toggle`: Đánh dấu xong/chưa xong.
        - `DELETE /trip/{tripId}/plan/checklists/{checklistId}`: Xóa mục checklist.
    - **Kiểm thử chất lượng**:
      - `mvn compile -q -o` -> BUILD SUCCESS (0 errors).
      - `mvn test-compile -q -o` -> BUILD SUCCESS (0 errors).

25. **Triển Khai Hoàn Chỉnh Frontend Next.js Cho Module Kế Hoạch & Lịch Trình Chuyến Đi (Trip Itinerary & Planning - `/plan`)**:
    - **Next.js BFF Handlers (`src/app/api/trip/[id]/plan/`)**:
      - `route.ts`: GET overview, POST ngày mới.
      - `days/[dayId]/route.ts`: PUT sửa ngày, DELETE xóa ngày.
      - `days/[dayId]/activities/route.ts`: POST thêm hoạt động.
      - `activities/[activityId]/route.ts`: PUT sửa hoạt động, DELETE xóa hoạt động.
      - `activities/[activityId]/status/route.ts`: PATCH & PUT cập nhật trạng thái hoạt động.
      - `checklists/route.ts`: GET, POST checklist.
      - `checklists/[checklistId]/route.ts`: PUT sửa, DELETE checklist.
      - `checklists/[checklistId]/toggle/route.ts`: PATCH & PUT toggle checklist.
    - **Feature Plan Frontend (`src/features/plan/`)**:
      - Types: `types/index.ts` ánh xạ 1:1 với DTOs của Spring Boot Core (`PlanActivity`, `PlanDay`, `PlanChecklist`, `TripPlanOverview`...).
      - Custom Hooks: `useTripPlan.ts` (lấy dữ liệu lịch trình tổng quan), `usePlanMutation.ts` (các mutation hooks cho hoạt động, ngày và checklist).
      - Components (1 Component / 1 File, const arrow function & export default, container owns spacing, explicit px units):
        - `PlanHeader.tsx`: Header trang hiển thị tên chuyến đi, địa điểm, các metrics (ngày, hoạt động, hoàn thành, chi phí dự kiến) và 2 nút "Chuẩn bị hành lý" & "Thêm hoạt động".
        - `PlanDayTabs.tsx`: Tabs chuyển đổi ngày ngang (Ngày 1, Ngày 2...) kèm badge đếm số hoạt động và format ngày `DD/MM/YYYY`.
        - `PlanEmptyState.tsx`: Trạng thái rỗng trực quan khi một ngày chưa có hoạt động nào.
        - `ActivityTimelineCard.tsx`: Thẻ hoạt động timeline hiển thị thời gian, node tròn timeline, chips danh mục & trạng thái, chi phí dự tính, menu thao tác (Đổi trạng thái, Ghi nhận thành chi tiêu, Sửa, Xóa).
        - `DayTimelineList.tsx`: Danh sách hoạt động được sắp xếp tự động theo trình tự thời gian.
        - `AddActivityForm.tsx` & `AddActivityDialog.tsx`: Dialog & form thêm hoạt động với validation và `AppNumberInput` định dạng tiền tệ realtime.
        - `EditActivityForm.tsx` & `EditActivityDialog.tsx`: Dialog & form sửa hoạt động với dữ liệu pre-filled.
        - `DeleteActivityDialog.tsx`: Hộp thoại xác nhận xóa hoạt động dựa trên `AppConfirmDialog`.
        - `ChecklistRow.tsx`, `AddChecklistForm.tsx`, `ChecklistDialog.tsx`: Quản lý danh mục hành lý & đồ dùng cần chuẩn bị trước chuyến đi với thanh tiến độ hoàn thành realtime.
        - `PlanOverview.tsx`: Component tổng quan điều phối toàn bộ state, derived active day (chuẩn React 19 không gây cascading render), dialogs và toast thông báo.
        - Trang App Router: `src/app/plan/page.tsx` render `PlanOverview`.
    - **Quốc tế hóa 100% VNI / ENG & Sidebar Menu**:
      - Đồng bộ 1:1 namespace `"plan"` trong `messages/vi.json` và `messages/en.json`.
      - Bổ sung `'plan'` vào `SidebarMessageKey` (`types.ts`) và cấu hình menu Sidebar `/plan` với icon `CalendarMonthOutlinedIcon`.
    - **Kiểm thử chất lượng**:
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.
      - `mvn test-compile -q -o` -> BUILD SUCCESS (0 errors).

26. **Chuyển Đổi Phông Chữ Toàn Bộ Ứng Dụng Sang "Comfortaa" & Tối Ưu Hiển Thị Chi Phí Ngày Trên Tabs (`/plan`)**:
    - **Font "Comfortaa" (Google Fonts)**:
      - Cấu hình tại `src/app/layout.tsx`: Nạp `Comfortaa` từ `next/font/google` với các subsets `['latin', 'latin-ext', 'vietnamese']`, thiết lập CSS variable `--font-comfortaa`, `display: 'swap'`.
      - Cấu hình CSS Variables tại `src/app/globals.css`: Gán `--font-display`, `--font-body`, `--font-sans` sang Comfortaa; thêm alias tương thích ngược `--font-outfit`, `--font-dm-serif-display` sang Comfortaa.
      - Tối ưu MUI Typography tại `src/base/theme/theme.ts`: Sử dụng `fontFamily: "var(--font-body)"` cho body, buttons và `MuiCssBaseline`; `var(--font-display)` cho `h1` - `h6` với letterSpacing phù hợp nét tròn của Comfortaa (`-0.5px` đến `0px`). Giữ nguyên font mono cho các bảng số liệu tài chính.
    - **Tối Ưu Tabs Ngày & Đồng Bộ Padding Timeline (`/plan`)**:
      - `PlanDayTabs.tsx`: Luôn hiển thị tổng chi phí dự kiến (kể cả khi không có hoạt động hoặc chi phí bằng 0 sẽ hiển thị `0 ₫`), đặt `minHeight: 74` và `minHeight: 16` cho hàng ngày tháng để toàn bộ các tab luôn có kích thước và chiều cao đồng đều 100%.
      - `ActivityTimelineCard.tsx`: Chuẩn hóa padding thẻ hoạt động thành `p: { xs: 2, md: 3 }` đồng bộ hoàn hảo với padding tổng quan trang `PlanOverview` (`p: { xs: 2, md: 3 }`).
      - `DayTimelineList.tsx`: Loại bỏ `py: 1` dư thừa, để `gap: 3` của `PlanOverview` điều phối khoảng cách tự nhiên; không bọc card tổng kết dư thừa.
      - `PlanEmptyState.tsx`: Chuẩn hóa padding responsive `px: { xs: 2, md: 3 }, py: { xs: 6, md: 8 }`.
      - `PlanOverview.tsx`: Bổ sung `bgcolor: 'action.hover', minHeight: '100%'` đồng bộ thiết kế với toàn bộ các trang tổng quan (`Overview`, `Expenses`, `Settlement`, `My Trips`).
    - **Kiểm thử**: `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

27. **Chuẩn Hóa Toàn Diện Kiến Trúc Layout Frontend & Khắc Phục Triệt Để Lệch Căn Lề Timeline (Page Layout Architecture & Alignment Fix)**:
    - **Nguyên nhân cốt lõi phát hiện**:
      - `AppShell.tsx` để trống padding trên thẻ `<Box component="main">`, dẫn đến tình trạng các trang con phải tự định nghĩa padding, và các component con (Tabs, Timeline, Banners) phải tự ước chừng padding/margin cục bộ để bù trừ.
      - Tại `/plan`, chuỗi thời gian `"07:00 – 08:00"` (101px độ rộng) bị gói trong hộp 85px căn phải (`alignItems: 'flex-end'`), gây tràn lề trái 16px vượt ra ngoài lề trang, cắt ngang vạch chuẩn xanh.
    - **Base Layout Primitives (`src/base/components/layout/`)**:
      - `AppPageContainer.tsx`: Đóng vai trò duy nhất sở hữu lề trong của trang (`p: { xs: 2, md: 3 }`), màu nền (`bgcolor: 'action.hover'`), chiều cao (`minHeight: '100%'`), và điều phối khoảng cách giữa các khối lớn bằng `gap: 3` (24px).
      - `AppPageHeader.tsx`: Header trang chuẩn hóa toàn diện (Icon, Title `h1` 800, Badge/Pill ngữ cảnh, Subtitle/Metadata, và cụm Actions căn phải).
    - **Khắc phục Lệch Timeline (`src/features/plan/`)**:
      - `ActivityTimelineCard.tsx`: Gỡ bỏ hoàn toàn `px: 3` và `mb: 1.5`, mở rộng cột thời gian lên `width: { xs: '95px', sm: '110px' }` (chứa vừa vặn 101px text, chấm dứt hoàn toàn hiện tượng tràn lề trái).
      - `DayTimelineList.tsx`: Sử dụng `<Stack spacing={2}>` điều phối khoảng cách giữa các thẻ hoạt động.
      - `PlanHeader.tsx` & `PlanDayTabs.tsx`: Gỡ bỏ các `pb: 1`, `pb: 0.5` cục bộ. Mọi khối con (`PlanHeader`, `PlanDayTabs`, `DayTimelineList`) đều bắt đầu chuẩn xác tại `x = 0` thẳng tắp theo vạch chuẩn.
      - `PlanOverview.tsx`: Sử dụng `AppPageContainer`.
    - **Đồng Bộ Hoá Toàn Bộ Các Trang Còn Lại**:
      - Chuyển đổi `Overview.tsx`, `MyTrips.tsx`, `MyTripsHeader.tsx`, `ExpenseOverview.tsx`, `SettlementOverview.tsx`, `TripFeaturePlaceholder.tsx` sang sử dụng `AppPageContainer` và `AppPageHeader`.
      - Xóa toàn bộ child margins (`mt: 0.5`, `mb: 1.5`) và padding cục bộ.
    - **Kiểm thử chất lượng**:
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

28. **Khắc Phục Lỗi Hiển Thị Tiêu Đề & Icon Trên TopBar Khi Vào Trang Lập Kế Hoạch (`/plan`)**:
    - **Nguyên nhân phát hiện**:
      - `PAGE_MESSAGE_KEYS` trong `AppTopBar.tsx` bị thiếu khai báo mapping cho route `'/plan'`. Khi người dùng truy cập `/plan`, hàm `matchedPath` trả về `undefined`, kích hoạt giá trị fallback mặc định là `'overview'`.
      - Tiêu đề bị gán cứng thành "Tổng quan" / "Overview", đồng thời icon bị hardcode cố định là `HomeRoundedIcon` cho toàn bộ các trang.
    - **Giải pháp**:
      - Thêm `'/plan': 'plan'` vào `PAGE_MESSAGE_KEYS`.
      - Tạo từ điển icon động `PAGE_ICONS`: ánh xạ tương ứng icon cho từng trang (`HomeRoundedIcon` cho Overview, `CalendarMonthRoundedIcon` cho Plan, `FlightTakeoffRoundedIcon` cho Trips, `SavingsRoundedIcon` cho Expenses, `HandshakeRoundedIcon` cho Settlement, `DocumentScannerRoundedIcon` cho Scan, `SmartToyRoundedIcon` cho AI).
    - **Kiểm thử chất lượng**:
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

29. **Thiết Lập Mặc Định Khi Chuyển Hoạt Động Thành Khoản Chi & Thống Nhất Danh Mục Dùng Chung (`Expense` & `Plan`)**:
    - **Yêu cầu & Mục tiêu**:
      - Khi bấm "Chuyển thành khoản chi" từ một hoạt động trong kế hoạch (`PlanActivity`), hộp thoại thêm chi tiêu (`AddExpenseDialog`) tự động điền sẵn các trường: tiêu đề (`title`), số tiền (`amount`), danh mục (`category`), ngày phát sinh (`expenseDate`).
      - Các giá trị này chỉ là mặc định ban đầu (initial defaults); người dùng hoàn toàn có thể chỉnh sửa tự do trước khi tạo.
      - Thống nhất 100% bộ danh mục (`category`) dùng chung giữa phân hệ Kế hoạch (`Plan`) và Chi tiêu (`Expense`).
    - **Triển khai kiến trúc Base Category Constants (`src/base/constants/`)**:
      - `category.constants.tsx`: Định nghĩa kiểu dữ liệu `TripCategory` (7 danh mục: `FOOD_BEVERAGE`, `ACCOMMODATION`, `TRANSPORTATION`, `SIGHTSEEING`, `SHOPPING`, `ENTERTAINMENT`, `OTHER`), danh sách `TRIP_CATEGORIES`, bảng màu/biểu tượng `CATEGORY_CONFIG`, và hàm tạo danh sách lựa chọn dropdown `getCategorySelectOptions(tCat)`.
      - Export tập trung qua `src/base/constants/index.ts`.
    - **Đồng bộ Types & Components**:
      - `ExpenseCategory` và `ActivityCategory` cùng alias sang `TripCategory`.
      - `AddExpenseDialog.tsx` & `AddExpenseForm.tsx`: Bổ sung prop `initialData?: AddExpenseInitialData` để khởi tạo state mặc định cho `title`, `amount`, `category`, `expenseDate`. Người dùng tự do nhập/sửa trên form. Sử dụng `key` động trên form để remount sạch sẽ khi mở hoạt động mới.
      - `PlanOverview.tsx`: Truyền `initialData` lấy từ `activity.title`, `activity.estimatedCost`, `activity.category`, và `day.planDate`. Đồng thời bảo toàn toàn bộ dữ liệu của hoạt động trong API `PUT /trip/{tripId}/plan/activities/{id}` khi gắn `expenseId`.
      - `AppCategoryChip.tsx`: Sử dụng trực tiếp `TripCategory` và `CATEGORY_CONFIG`.
      - `ActivityTimelineCard.tsx`: Thay thế chip đơn giản bằng `AppCategoryChip` đồng bộ màu sắc và icon với chi tiêu.
      - `EditExpenseForm.tsx`, `AddActivityForm.tsx`, `EditActivityForm.tsx`, `SetBudgetForm.tsx`: Đồng bộ sử dụng `getCategorySelectOptions` và `TRIP_CATEGORIES`.
      - `messages/vi.json` & `messages/en.json`: Đồng bộ nhãn dịch của `plan.categories` khớp 100% với `expense.categories`.
    - **Kiểm thử chất lượng**:
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.
      - `mvn test-compile -q -o` -> BUILD SUCCESS.

30. **Khắc Phục Lỗi Hoạt Động Vẫn Hiển Thị 'PAID' Sau Khi Xóa Khoản Chi Tiêu Liên Kết (Expense Deletion Activity Unlinking & Self-Healing Sync)**:
    - **Nguyên nhân phát hiện**:
      - Khi xóa một khoản chi (`DELETE /trip/{tripId}/expenses/{expenseId}`), phương thức `ExpenseService.deleteExpense` trước đây chỉ thực hiện đánh dấu xóa trên entity `ExpenseEntity` (`isDel = true`, `status = DELETED`), nhưng hoàn toàn không cập nhật trường `expense_id` trên các hoạt động trong kế hoạch (`PlanActivityEntity`) đang liên kết với khoản chi đó.
      - Do đó, `activity.expenseId` vẫn giữ nguyên giá trị ID cũ trong cơ sở dữ liệu.
      - Khi người dùng quay lại trang Lập kế hoạch (`/plan`), API `GET /trip/{tripId}/plan` vẫn trả về chuỗi `expenseId`. Trên giao diện, điều kiện `{activity.expenseId && <Chip label={t('spentChip')} />}` tiếp tục render chip "Đã chi" / "PAID", đồng thời menu 3 chấm ẩn đi tùy chọn "Chuyển thành khoản chi".
    - **Giải pháp xử lý 2 tầng (Immediate Unlink + Self-Healing Check)**:
      - **Tầng 1 (Immediate Unlink tại `ExpenseService.deleteExpense`)**:
        - Inject `PlanActivityRepository` vào `ExpenseService`.
        - Khi xóa khoản chi, truy vấn toàn bộ các hoạt động có `expenseId` tương ứng (`findAllByExpenseIdAndIsDelFalse`).
        - Xóa liên kết (`activity.setExpenseId(null)`). Nếu hoạt động đang ở trạng thái `COMPLETED` do chuyển đổi từ chi tiêu, tự động hoàn tác về trạng thái `PLANNED` (`activity.updateStatus(ActivityStatus.PLANNED)`), sau đó lưu vào DB.
      - **Tầng 2 (Self-Healing tại `PlanService.getTripPlanOverview`)**:
        - Inject `ExpenseRepository` vào `PlanService`.
        - Khi tải tổng quan kế hoạch chuyến đi, thu thập toàn bộ `expenseId` của các hoạt động trong chuyến đi và truy vấn các khoản chi còn active (`!isDel && status != DELETED`).
        - Nếu phát hiện bất kỳ hoạt động nào trỏ tới một `expenseId` không còn tồn tại hoặc đã bị xóa trước đó, hệ thống tự động dọn sạch `act.setExpenseId(null)`, khôi phục `status = PLANNED` và lưu vào DB (tự phục hồi dữ liệu cũ đã bị lỗi).
    - **Kiểm thử chất lượng**:
      - `mvn test-compile -q -o` -> BUILD SUCCESS (0 errors).
      - `npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

31. **Chuẩn Hóa Toàn Diện Cơ Chế Validation Form 2 Lớp (Backend & Frontend) Cho Các Trường Bắt Buộc (Required Fields)**:
    - **Nguyên nhân phát hiện**:
      - Trên Frontend (`trip-budget-web`):
        - Tại `AddExpenseForm.tsx` và `EditExpenseForm.tsx`, nhãn hiển thị `"Ngày chi tiêu *"` và `"Người thanh toán *"`, tuy nhiên hàm `validate()` chỉ kiểm tra `title` và `amount`. Nếu người dùng xóa trống ngày chi tiêu hoặc không chọn người trả tiền, hàm `validate()` vẫn trả về `true` và gửi form lên server. Ngoài ra, `AppTextField` (ngày) và `AppSelect` (người trả) không được truyền các props `error` và `helperText`.
        - Tại `AddActivityForm.tsx` và `EditActivityForm.tsx`, khi để trống tiêu đề, form gọi `setTitleError(tDialog('titleLabel'))` khiến thông báo lỗi hiển thị lại nhãn `"Tên hoạt động *"` thay vì thông báo lỗi rõ ràng. Đồng thời không kiểm tra thứ tự giờ bắt đầu / kết thúc (`endTime < startTime`).
        - Tại `InviteMemberForm.tsx`, khi để trống email, `setError(t('emailLabel'))` hiển thị nhãn `"Email thành viên *"`.
        - Tại `RecordSettlementForm.tsx`, thiếu kiểm tra ngày thanh toán (`settledAt`).
      - Trên Backend DTOs (`tripbudget-core`):
        - `CreateExpenseRequest.java` và `UpdateExpenseRequest.java`: thiếu `@NotNull` trên `expenseDate`. Trong `ExpenseService.java`, nếu `expenseDate == null` backend tự động fallback sang `LocalDate.now()`, và nếu `payerId == null` fallback sang `currentUserId`. Do đó dù người dùng không nhập trường bắt buộc ở UI, request vẫn lọt qua backend và được lưu tự động!
        - `CreateTripRequest.java` và `UpdateTripRequest.java`: thiếu `@NotBlank` trên `destination` và `@NotNull` trên ngày bắt đầu/kết thúc.
        - `UpdateActivityRequest.java`: thiếu `@NotBlank` trên `title`.
    - **Giải pháp xử lý triệt để 2 lớp**:
      - **Lớp 1: Backend DTOs Validation (`tripbudget-core`)**:
        - `CreateExpenseRequest.java`: Thêm `@NotNull(message = "Expense date is required")` trên `expenseDate`.
        - `UpdateExpenseRequest.java`: Thêm `@NotBlank` trên `title`, `@NotNull` trên `category`, `@NotNull @Positive` trên `amount`, `@NotNull` trên `expenseDate`.
        - `CreateTripRequest.java`: Thêm `@NotBlank(message = "Destination is required")` trên `destination`.
        - `UpdateTripRequest.java`: Thêm `@NotBlank` trên `name`, `destination`, và `@NotNull` trên `startDate`, `endDate`.
        - `UpdateActivityRequest.java`: Thêm `@NotBlank(message = "Title is required")` trên `title`.
      - **Lớp 2: Frontend Form Validation & UI Error Feedback (`trip-budget-web`)**:
        - `AddExpenseForm.tsx` & `EditExpenseForm.tsx`: Mở rộng state `errors` quản lý `expenseDate` và `payerId`. Kiểm tra bắt buộc trong `validate()`, hiển thị `error` và `helperText` màu đỏ dưới ô nhập liệu tương ứng.
        - `AddActivityForm.tsx` & `EditActivityForm.tsx`: Thay `setTitleError(tDialog('titleLabel'))` bằng `setTitleError(tDialog('titleRequired'))`, bổ sung kiểm tra `endTime < startTime` và hiển thị thông báo lỗi `timeOrderInvalid`.
        - `InviteMemberForm.tsx`: Bổ sung `emailRequired` và `emailInvalid` chuẩn đa ngôn ngữ.
        - `RecordSettlementForm.tsx`: Kiểm tra bắt buộc ngày thanh toán `settledAt`.
        - `messages/vi.json` & `messages/en.json`: Bổ sung đầy đủ các chuỗi thông báo lỗi bản địa hóa tương ứng.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.
      - `mvn test-compile -q -o` -> BUILD SUCCESS (0 errors).

32. **Khắc Phục Lỗi Vỡ Layout Dòng Phụ Đề (Subtitle) Trên Header Trang Quản Lý Chi Tiêu (`/expenses`)**:
    - **Nguyên nhân phát hiện**:
      - Tại `ExpenseOverview.tsx`, prop `subtitle` của `AppPageHeader` được truyền vào dưới dạng một React Fragment `<> ... </>` chứa các phần tử con rời rạc: text `"Trip:"`, component `<Box component="strong">`, text `"• Destination:"`, và `<strong>`.
      - Trong `AppPageHeader.tsx`, khối chứa bên trái là một Flexbox dạng cột (`display: 'flex', flexDirection: 'column', gap: 0.5`).
      - Khi `subtitle` là một React Fragment (`<> ... </>`), React không sinh thẻ bọc DOM nào. Toàn bộ các phần tử con bên trong Fragment bị coi là các flex items độc lập của Flexbox cột, khiến mỗi cụm từ bị rớt xuống một dòng riêng biệt (4 dòng thay vì nằm ngang trên cùng 1 dòng).
    - **Giải pháp xử lý triệt để 2 phía**:
      - Phía Component (`ExpenseOverview.tsx`): Bọc toàn bộ thông tin phụ đề trong `<Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', flexWrap: 'wrap', fontSize: '14px', color: 'text.secondary' }}>`, các phần tử con sử dụng `<Typography component="span">` hoặc `<span>`, giúp toàn bộ thông tin `Trip: [Tên chuyến đi] · Destination: [Điểm đến]` luôn hiển thị thẳng hàng, sang trọng và tự động xuống dòng mượt mà trên màn hình nhỏ.
      - Phía Primitives (`AppPageHeader.tsx`): Bổ sung thẻ bọc an toàn `<Box sx={{ minWidth: 0 }}>{subtitle}</Box>` khi `subtitle` không phải kiểu chuỗi `string`, ngăn ngừa hiện tượng các phần tử con trong Fragment phá vỡ cấu trúc flex của Header trang.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

33. **Chuẩn Hóa Đa Ngôn Ngữ Định Dạng Tiền Tệ Thu Gọn (Compact Currency Formatting: 'tr', 'tỷ', 'k' Cho Tiếng Việt & 'M', 'B', 'K' Cho Tiếng Anh)**:
    - **Yêu cầu & Mục tiêu**:
      - Khi hiển thị đơn vị tiền tệ dạng thu gọn (compact currency), hệ thống trước đây gán cứng các hậu tố tiếng Việt (`tr`, `tỷ`, `k`) cho đồng tiền VND bất kể ngôn ngữ hiện tại của ứng dụng.
      - Khi người dùng chuyển giao diện sang Tiếng Anh (`en`), các đơn vị phải tương ứng chuẩn quốc tế: `M` (Million - Triệu), `K` (Thousand - Nghìn), `B` (Billion - Tỷ).
    - **Giải pháp triển khai (`src/base/utils/currency.ts`)**:
      - Xây dựng hàm `resolveLocale(locale?: string)` thông minh: ưu tiên locale được truyền vào trực tiếp, nếu không có sẽ tự động phát hiện qua `document.documentElement.lang` hoặc cookie `trip-budget-locale`, fallback về `'vi'`.
      - Nâng cấp `formatCompactCurrency`:
        - Với Tiếng Việt (`vi`): Giữ nguyên văn phong trực quan quen thuộc: `>= 1 tỷ` -> `${val} tỷ`, `>= 1 triệu` -> `${val} tr`, `>= 1 nghìn` -> `${val}k`.
        - Với Tiếng Anh (`en`): Tự động chuyển đổi sang chuẩn quốc tế: `>= 1 tỷ` -> `${val}B`, `>= 1 triệu` -> `${val}M`, `>= 1 nghìn` -> `${val}K`.
        - Với các ngoại tệ khác (`USD`, `EUR`...): Tự động áp dụng `Intl.NumberFormat` compact chuẩn theo locale mục tiêu (`$15M` khi tiếng Anh, `15,0 Tr US$` khi tiếng Việt).
      - Nâng cấp `formatCurrency`: Tự động áp dụng định dạng phân cách hàng nghìn và ký hiệu tiền tệ chuẩn hóa (`15.000.000 ₫` cho Tiếng Việt, `₫15,000,000` cho Tiếng Anh).
      - Đồng bộ truyền `useLocale()` từ `next-intl` tại các component gọi định dạng thu gọn: `SidebarTripCard.tsx`, `BudgetMetricsCards.tsx`, `CategorySpendingList.tsx`.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

34. **Đồng Bộ Vị Trí Ký Hiệu Tiền Tệ '₫' Cho Đồng VND Cả Khi Dùng Tiếng Anh Và Tiếng Việt (Khắc Phục Lỗi '13đ' vs 'đ13')**:
    - **Nguyên nhân phát hiện**:
      - Khi chuyển sang Tiếng Anh (`en`), thư viện `Intl.NumberFormat('en-US', { style: 'currency', currency: 'VND' })` mặc định theo chuẩn tiếng Anh đặt ký hiệu tiền tệ lên đầu chuỗi (`₫13` hoặc `₫15,000,000`), trong khi ở Tiếng Việt là `13 ₫` hoặc `15.000.000 ₫`.
      - Điều này khiến giao diện bị lệch pha: một số chỗ hiển thị `13đ` (hậu tố) và một số chỗ hiển thị `đ13` (tiền tố), hoặc khi đổi ngôn ngữ vị trí ký hiệu bị đảo lộn không thuận mắt người dùng.
    - **Giải pháp xử lý (`src/base/utils/currency.ts`)**:
      - Với đồng VND, chuẩn hóa quy tắc bất biến: ký hiệu `₫` luôn luôn đặt phía sau số tiền (`${formatted} ₫`) trên toàn bộ các ngôn ngữ (cả Tiếng Anh và Tiếng Việt), bảo đảm tính tự nhiên và đồng nhất 100% trong toàn bộ ứng dụng (`13 ₫`, `15,000,000 ₫` trên bản ENG; `13 ₫`, `15.000.000 ₫` trên bản VNI).
      - Ngoại tệ khác (`USD`, `EUR`...) tiếp tục tuân thủ vị trí tự nhiên của đồng tiền đó (`$15` trên ENG, `15 US$` trên VNI).
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

35. **Triển Khai Tính Năng Đo Khoảng Cách Giữa Các Hoạt Động & Tối Ưu Hóa Lộ Trình Di Chuyển (Smart Route / TSP) Sử Dụng Lượng Free Của Google Maps API (`/plan`)**:
    - **Yêu cầu & Mục tiêu**:
      - Người dùng cần đo khoảng cách và thời gian di chuyển giữa các hoạt động (Activity A $\to$ B) trong lịch trình ngày.
      - Sắp xếp lại thứ tự các hoạt động trong ngày sao cho tổng quãng đường di chuyển là ngắn nhất (Route Optimization / Traveling Salesperson Problem).
      - Tận dụng lượng miễn phí hàng tháng của Google Maps Platform ($200 USD free monthly credit / ~40.000 lượt Distance Matrix) một cách tiết kiệm, an toàn, không sợ bị cạn hạn mức hoặc phát sinh chi phí ngoài ý muốn.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Tầng 1: Next.js API Route Handler (`src/app/api/maps/distance/route.ts`)**:
        - Đóng vai trò Backend Proxy bảo mật `GOOGLE_MAPS_API_KEY` (hoặc `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`), loại bỏ lỗi CORS của trình duyệt.
        - Tích hợp **Server-side in-memory Cache** cho các cặp `origin:::destination`. Nếu cặp địa điểm đã từng được tính toán, hệ thống trả về ngay từ RAM mà không gửi thêm bất kỳ HTTP request nào đến Google Maps.
        - Cơ chế **Fallback Resilience**: Nếu chưa cấu hình API Key trong `.env` hoặc Google Maps bị lỗi mạng/hết quota, route tự động sinh khoảng cách ước tính logic (`isEstimated: true`) giúp UI và thuật toán tối ưu luôn hoạt động 100% trơn tru, không bao giờ bị gián đoạn hay văng lỗi 500.
      - **Tầng 2: Client Service & Thuật toán Tối ưu Lộ trình (`src/features/plan/services/googleMapsService.ts`)**:
        - Tích hợp **Client-side LocalStorage Cache** (`tb_distance_v1:`). Khi người dùng duyệt các ngày trong lịch trình hoặc đổi tab, dữ liệu được đọc trực tiếp từ LocalStorage với 0 lượt gọi API.
        - **Thuật toán Heuristic TSP (Nearest-Neighbor + 2-Opt Local Search)**:
          - Chạy trực tiếp trên trình duyệt bằng TypeScript (< 1ms).
          - Giữ cố định điểm xuất phát đầu ngày (người dùng có thể tùy chọn điểm xuất phát bất kỳ trong danh sách), sau đó hoán vị tối ưu thứ tự các điểm tiếp theo để tổng số km di chuyển là ngắn nhất.
          - Tính toán trực tiếp số km và thời gian tiết kiệm được (`savedDistanceMeters`, `savedPercentage`, `savedDurationSeconds`).
      - **Tầng 3: UI Components Trực Quan & Thẩm Mỹ Cao**:
        - `ActivityDistanceConnector.tsx`: Khối đo khoảng cách đặt tại cột thời gian (bên trái timeline), hiển thị badge nhỏ gọn gồm khoảng cách, thời gian di chuyển và nút mở Google Maps, giúp khu vực Activity Card bên phải hoàn toàn thông thoáng, trực quan và liền mạch.
        - `DayTimelineList.tsx`: Hiển thị thanh tóm tắt di chuyển đầu ngày (`🚗 Lộ trình di chuyển trong ngày: 14.8 km (~35 phút) • 3 chặng`) và nút `⚡ Tối ưu lộ trình`.
        - `OptimizeRouteDialog.tsx`: Modal so sánh trực quan Lộ trình hiện tại vs Lộ trình đề xuất tối ưu (Hiển thị rõ % quãng đường giảm được, thời gian tiết kiệm được, danh sách thứ tự mới có số thứ tự #1, #2, #3...), cho phép chọn điểm xuất phát và nút `⚡ Áp dụng lộ trình tối ưu` tự động cập nhật `orderIndex` của các activity vào database.
        - `PlanOverview.tsx`: Kết nối state dialog và gọi cập nhật `orderIndex` hàng loạt khi áp dụng thành công.
        - Đa ngôn ngữ đầy đủ trong `messages/vi.json` và `messages/en.json`.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

36. **Tích Hợp Tìm Kiếm & Tự Động Gợi Ý Địa Điểm Bản Đồ (`LocationAutocompleteInput.tsx`) Cho Form Activity (`AddActivityForm` & `EditActivityForm`)**:
    - **Yêu cầu & Mục tiêu**:
      - Khi tạo/sửa hoạt động trong kế hoạch, ô nhập "Địa điểm" có thể tìm kiếm gợi ý địa điểm như trên Google Maps / OpenStreetMap.
      - **Bảo toàn văn bản tự do (Free-solo Text)**: Nếu không tìm thấy địa điểm trên bản đồ hoặc người dùng muốn nhập địa chỉ riêng biệt (ví dụ: _"Nhà của Nam"_, _"Quán cà phê cóc gần khách sạn"_), hệ thống vẫn giữ nguyên 100% text gốc mà người dùng đã gõ mà không bị ép buộc chọn từ dropdown.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Tầng Backend-for-Frontend (`/api/maps/places`)**:
        - Route Handler `GET /api/maps/places?q=...&lang=...` hỗ trợ tìm kiếm địa điểm thông minh.
        - Tự động gọi **Google Places Autocomplete API** nếu có cấu hình `GOOGLE_MAPS_API_KEY`.
        - Tự động **fallback sang OpenStreetMap Nominatim** (hoàn toàn miễn phí, không cần bất kỳ API key nào) nếu không có Google key hoặc lỗi kết nối.
        - Tích hợp in-memory cache theo từ khóa tìm kiếm (`placeCache`) để tiết kiệm tối đa lượt gọi API.
      - **Tầng UI Component (`LocationAutocompleteInput.tsx`)**:
        - Sử dụng MUI `Autocomplete` với chế độ `freeSolo={true}`.
        - Kỹ thuật Debounce 320ms giảm thiểu request khi người dùng đang gõ phím.
        - Dropdown hiển thị tên địa điểm chính (in đậm), địa chỉ chi tiết (phụ đề), icon `Place` và badge nguồn dữ liệu (`Google Maps` hoặc `Bản đồ`).
        - Tùy chọn đặc biệt đầu danh sách: `"Sử dụng địa chỉ tự do này: [text đã gõ]"` cho phép người dùng chủ động bấm chọn hoặc tiếp tục gõ văn bản tự do.
        - Trạng thái tải trực quan với `CircularProgress` tích hợp trong `endAdornment`.
        - Áp dụng đồng bộ vào cả `AddActivityForm.tsx` và `EditActivityForm.tsx`.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

37. **Tích Hợp Fallback Đo Khoảng Cách & Thời Gian Lái Xe Bằng OpenStreetMap (OSRM + Nominatim) Khi Không Có Google Maps API Key (`/api/maps/distance`)**:
    - **Yêu cầu & Mục tiêu**:
      - Nếu người dùng chưa cấu hình `GOOGLE_MAPS_API_KEY` (hoặc Google Maps lỗi/hết quota), thay vì chỉ sinh số đo ước tính nội bộ (heuristic), hệ thống tự động fallback sang **OpenStreetMap** để đo khoảng cách và thời gian lái xe thực tế theo mạng lưới đường bộ.
      - **Bảo lưu đường dẫn trực tiếp Google Maps**: Nút mở bản đồ trực tiếp trên `ActivityDistanceConnector.tsx` vẫn giữ nguyên 100% là link Google Maps (`https://www.google.com/maps/dir/...`), không thay đổi sang nền tảng khác.
    - **Kiến trúc 3 tầng (3-Tier Distance Engine) & Cải tiến độ chính xác**:
      - **Tầng 1 (Google Maps Distance Matrix API)**: Kích hoạt khi có `GOOGLE_MAPS_API_KEY`, cung cấp số đo và thời gian giao thông theo chuẩn Google Maps.
      - **Tầng 2 (OpenStreetMap Nominatim + OSRM Routing + GPS Haversine Fallback)**:
        - **Phân giải địa điểm thông minh**: Giới hạn phạm vi tìm kiếm theo quốc gia Việt Nam (`countrycodes=vn`). Nếu tìm tên gốc không thấy, tự động ghép thêm ngữ cảnh điểm đến của chuyến đi (`destinationContext`, vd: `"Chùa Hang, An Giang"`).
        - **Chống Rate-Limit (1 req/s) của Nominatim**: Pre-geocode tuần tự toàn bộ địa điểm độc nhất trong ngày với khoảng nghỉ 200ms, loại bỏ hoàn toàn lỗi HTTP 429 khi mở nhiều hoạt động.
        - **OSRM Road Routing & Haversine GPS Fallback**: Tính đường xe chạy thực tế trên OSRM (`router.project-osrm.org`). Nếu OSRM không tìm thấy tuyến đường xe hơi (đường hẻm, đi bộ, hải đảo), tự động tính theo công thức khoảng cách Haversine GPS $\times$ hệ số uốn lượn đường bộ 1.35x, đảm bảo sai số chỉ dưới 5-10% thay vì sinh số ngẫu nhiên.
      - **Tầng 3 (Heuristic Deterministic Fallback)**: Chỉ kích hoạt nếu địa điểm là chuỗi text tự do hoàn toàn không tìm thấy tọa độ trên bản đồ thế giới. **Tuyệt đối không lưu cache** các kết quả heuristic vào `serverCache` hay `localStorage` để cho phép hệ thống tự động thử lại khi có mạng hoặc khi người dùng cập nhật địa chỉ.
      - **Nâng cấp Cache Version (`tb_distance_v2:`)**: Tự động vô hiệu hóa toàn bộ cache phỏng đoán cũ trong trình duyệt của người dùng.
      - **Bảo toàn link Google Maps**: Link xem chỉ đường `gmapsUrl` luôn trỏ tới Google Maps web (`travelmode=driving`).
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

38. **Tích hợp Kiến trúc AI Lên Lịch Trình Tự Động (AI Trip Planner) Bằng Python FastAPI, Spring Boot Core & Next.js Hub (`/ai` & `/plan`)**:
    - **Yêu cầu & Mục tiêu**:
      - Giải quyết bài toán "trang giấy trắng" (empty state) cho người dùng khi tạo chuyến đi mới bằng cách ứng dụng AI tự động đề xuất toàn bộ lịch trình chuyến đi (ngày, giờ, địa điểm, chi phí ước tính, phân loại danh mục).
      - Xây dựng trải nghiệm AI hoàn chỉnh trên cả 2 trang:
        - **Trang AI Hub (`/ai`)**: Trung tâm điều khiển AI toàn diện với việc tự động nhận diện chuyến đi đang chọn, cho phép tùy biến điểm đến, số ngày, số người, ngân sách, gợi ý phong cách bằng chip tags, hiển thị khả năng nổi bật của AI và tự động chuyển trang sang `/plan` sau khi tạo.
        - **Trang Kế hoạch (`/plan`)**: Tích hợp nút `AI Lên lịch trình` trực tiếp trên `PlanHeader.tsx` mở modal `AiPlannerDialog.tsx` mượt mà, hỗ trợ tự động điền sẵn thông tin chuyến đi và cập nhật lại timeline ngay lập tức không cần tải lại trang.
      - **Đảm bảo 100% đa ngôn ngữ (vi/en)**: Toàn bộ nhãn, thông báo, nút bấm, hướng dẫn và lỗi đều được khai báo trong `messages/vi.json` và `messages/en.json`.
      - **Tuân thủ React 19 & React Compiler**: Loại bỏ hoàn toàn cascading renders (`react-hooks/set-state-in-effect`) và lỗi memoization, đạt chuẩn chất lượng nghiêm ngặt của dự án.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Tầng 1: AI Microservice (Python FastAPI)**:
        - Cấu trúc module chuẩn Enterprise: `app/routers/ai_router.py`, `app/services/ai_service.py`, `app/schemas/ai_schema.py`.
        - Cơ chế **Auto-Fallback Model Routing 2026**: Tự động ưu tiên các model Free Tier (`gemini-flash-lite-latest`, `gemini-3.5-flash-lite`), tự động bỏ qua lỗi 402/404 và tự động retry khi gặp lỗi 503 quá tải.
        - File `requirements.txt` tối giản không khóa cứng phiên bản cũ để tương thích với Python 3.14 trên Render.com, loại bỏ lỗi biên dịch Rust (`maturin`).
      - **Tầng 2: Core Backend (Spring Boot)**:
        - `AiPlanController.java`: Mapped tại `/trip/{tripId}/plan/ai/generate`, giải mã hashids, xác thực `@CurrentUser CurrentUserDto user` và trả về `ApiResponse<TripPlanOverviewResponse>`.
        - `AiPlanService.java`: Kiểm tra quyền thành viên hoạt động (`getActiveMemberTrip`, `assertCanEditPlan`), gọi dịch vụ AI qua `${AI_SERVICE_URL}`, tái sử dụng ngày đã có (`PlanDayEntity`) tránh lỗi trùng lặp khóa chính, và lưu danh sách hoạt động `PlanActivityEntity` theo thứ tự `orderIndex`.
      - **Tầng 3: Next.js BFF & Frontend UI**:
        - Route Handler `POST /api/trip/[id]/plan/ai/generate`: Chuyển tiếp request có gắn cookie `access_token` từ trình duyệt sang Spring Boot core.
        - Hook React Query `useGenerateAiPlan` trong `src/features/plan/hooks/usePlanMutation.ts`: Sử dụng `useMutationPost` chuẩn mực.
        - Component `AiPlannerDialog.tsx`: Modal gọn gàng, tích hợp `AppNumberInput` nhập tiền tệ, gợi ý chip sở thích nhanh.
        - Component `AiPlannerView.tsx`: Trang `/ai` trực quan, giải thích năng lực AI, banner trạng thái chuyến đi đang kích hoạt và điều hướng tức thì.
39. **Hoàn thiện Trải nghiệm Lên Lịch Trình AI & Tính Năng Đặt Lại Lịch Trình Từng Ngày (`Reset Day Activities`)**:
    - **Yêu cầu & Mục tiêu**:
      - Tích hợp ô nhập điểm đến thông minh `DestinationAutocomplete` vào cả form AI modal (`AiPlannerDialog.tsx`) và trang AI Hub (`AiPlannerView.tsx`).
      - Khóa ô nhập thời lượng chuyến đi (`duration / days`) ở trạng thái `disabled`, giá trị tính toán hoàn toàn tự động và tuyệt đối tuân theo `startDate` và `endDate` của chuyến đi để tránh lệch dữ liệu giữa chuyến đi và kế hoạch.
      - Thêm tính năng **Xóa / Đặt lại toàn bộ lịch trình trong ngày cụ thể (Reset Day Activities)** để người dùng có thể xóa sạch mọi hoạt động của ngày đó về trạng thái trống (empty state) khi muốn lên kế hoạch lại từ đầu hoặc khi tạo lịch mới mà không phải xóa thủ công từng hoạt động.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Tầng Backend Core (Spring Boot)**:
        - `PlanService.java`: Thêm method `resetDayActivities(Long currentUserId, Long tripId, Long dayId)`: Xác thực quyền chỉnh sửa kế hoạch của người dùng, tìm danh sách hoạt động chưa xóa (`isDeleted = false`) thuộc ngày được chỉ định và đánh dấu xóa (`act.markDeleted()`).
        - `PlanController.java`: Endpoint `@DeleteMapping("/days/{dayId}/activities")` nhận `dayId` mã hóa Hashids, giải mã an toàn và trả về `ApiResponse.success(null, "Day activities reset successfully")`.
      - **Tầng BFF (Next.js App Router)**:
        - Route Handler `DELETE /api/trip/[id]/plan/days/[dayId]/activities/route.ts`: Chuyển tiếp yêu cầu HTTP DELETE tới Spring Boot Core kèm cookie `access_token` hợp lệ.
      - **Tầng Frontend Client**:
        - Hook React Query: Khai báo `useResetDayActivities` trong `usePlanMutation.ts` sử dụng `useMutationDelete`.
        - Component `DayTimelineList.tsx`: Thêm thanh tiêu đề ngày với tổng số hoạt động, chi phí ước tính trong ngày và nút bấm `Đặt lại ngày này` (`RestartAltRoundedIcon`). Nút chỉ hiển thị khi ngày đó đang có ít nhất 1 hoạt động.
        - Component `PlanOverview.tsx`: Kết nối `AppConfirmDialog` với modal cảnh báo xác nhận trước khi thực hiện reset để tránh thao tác nhầm lẫn; tự động làm mới (`refetch()`) timeline và hiển thị toast thông báo thành công.
        - Tích hợp `DestinationAutocomplete`: Cung cấp gợi ý địa điểm mượt mà, hỗ trợ tìm kiếm theo tỉnh/thành phố và quốc gia, bảo toàn text nhập tự do.
        - Khóa ô `days`: Set `disabled` kèm `helperText` diễn giải rõ lý do ngày được cố định theo ngày bắt đầu và kết thúc của chuyến đi.
      - **Đa ngôn ngữ & Tiêu chuẩn chất lượng**:
        - Khai báo 100% bản dịch trong `messages/vi.json` và `messages/en.json` (`resetDayBtn`, `dialog.resetDayTitle`, `dialog.resetDayDesc`, `dialog.confirmResetDay`, `dialog.aiDaysDisabledHelper`, `toasts.resetDaySuccess`, `aiPlanner.daysDisabledHelper`).
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

40. **Triển khai Cơ chế Xác thực Nội bộ Service-to-Service (M2M) Cho AI Microservice (`X-Internal-API-Key`)**:
    - **Yêu cầu & Mục tiêu**:
      - Loại bỏ lỗ hổng bảo mật: Service AI Python (`tripbudget-ai`) trước đây mở công khai không có xác thực, dẫn tới rủi ro bị khai thác "xài chùa" Google Gemini API Key hoặc tấn công DDoS làm cạn kiệt hạn mức.
      - Thiết lập cơ chế xác thực nội bộ an toàn, zero-latency, chuẩn kiến trúc Microservices giữa Spring Boot Core và Python FastAPI.
      - Chống tấn công Timing Attack khi so sánh chuỗi bảo mật.
      - Đảm bảo trải nghiệm dev mượt mà: Có fallback key mặc định cho môi trường local dev để các lập trình viên không bị vướng lỗi cấu hình, đồng thời hỗ trợ ghi đè linh hoạt qua biến môi trường (`INTERNAL_API_KEY` / `AI_SERVICE_API_KEY`) khi deploy production lên Render/Cloud.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Tầng AI Service (Python FastAPI)**:
        - `app/core/security.py`: Xây dựng dependency `verify_internal_api_key` sử dụng `APIKeyHeader(name="X-Internal-API-Key")`.
        - Ứng dụng hàm **`secrets.compare_digest(api_key, expected_key)`** chuẩn thư viện bảo mật Python để so sánh chuỗi với thời gian cố định ($O(1)$ constant-time), chặn đứng mọi hình thức tấn công Timing Attack đo độ trễ suy đoán key.
        - Gắn dependency bảo vệ các endpoint nhạy cảm (`/api/ai/generate-plan`, `/api/ai/models`).
        - Duy trì endpoint công khai `/api/ai/health` phục vụ kiểm tra trạng thái (health-check/liveness probe) tự động cho hạ tầng Render.com / Kubernetes.
      - **Tầng Core Backend (Spring Boot)**:
        - Cấu hình `ai.service.api-key: ${AI_SERVICE_API_KEY:tb_sec_dev_internal_key_2026}` trong `application.yml` và `.env`.
        - `AiPlanService.java`: Khai báo `@Value("${ai.service.api-key}")`, đóng gói request vào `HttpEntity` với header `X-Internal-API-Key` khi thực hiện gọi REST Template sang Python AI.
    - **Kiểm thử chất lượng**:
      - Python unit test: Xác thực từ chối 401 khi thiếu header hoặc sai key, chấp thuận 200 khi đúng key.
      - Spring Boot Core: `mvn compile -o -DskipTests` -> `BUILD SUCCESS`.
      - Frontend Web: `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

41. **Thay Thế Favicon Gốc Thành Logo Thương Hiệu Trên Tab Trình Duyệt (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`)**:
    - **Yêu cầu & Mục tiêu**:
      - Thay thế biểu tượng tam giác Vercel mặc định của Next.js bằng logo thương hiệu chính thức của Trip Budget (tương tự component `SidebarBrand.tsx`):
        - Hộp bo góc vuông mềm mại (`border-radius: 12px` / 28%).
        - Gradient chéo 135 độ từ màu thương hiệu chính (`#1E3A8A`) sang xanh tươi sáng (`#0EA5E9`).
        - Biểu tượng máy bay cất cánh màu trắng (`FlightTakeoffRoundedIcon`) xoay nghiêng -18 độ sắc nét.
      - Tối ưu hiển thị hoàn hảo trên mọi kích cỡ màn hình, tab trình duyệt, màn hình Retina/4K và thiết bị di động.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Vector Icon SVG (`src/app/icon.svg` & `public/icon.svg`)**:
        - Chuẩn hóa tọa độ SVG `viewBox="0 0 38 38"`, định nghĩa `<linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">`.
        - Tọa độ icon máy bay được căn chính giữa tại `(19, 19)`, xoay `rotate(-18)` và scale tỉ lệ chuẩn `0.8333`.
        - Trình duyệt hiện đại (Chrome, Safari, Firefox, Edge) tự động ưu tiên load file vector SVG với `type="image/svg+xml" sizes="any"`, đảm bảo hình ảnh không bao giờ bị vỡ hạt.
      - **Multi-size ICO (`src/app/favicon.ico` & `public/favicon.ico`)**:
        - Tạo file nhị phân `.ico` chuẩn chứa đồng thời 3 kích thước: `16x16`, `32x32`, `48x48` để phục vụ các yêu cầu trực tiếp `/favicon.ico` và các trình duyệt truyền thống.
      - **Apple Touch Icon (`src/app/apple-icon.png`)**:
        - Sinh ảnh PNG độ phân giải cao `180x180` dành cho tính năng Add to Home Screen và bookmark trên iOS/macOS Safari.
      - **Metadata Configuration (`src/app/layout.tsx`)**:
        - Khai báo rõ ràng trong `metadata.icons` theo đúng chuẩn Next.js App Router.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

42. **Đồng Bộ Giao Diện Dialog Lịch Sử Hoạt Động (`ActivityLogDialog.tsx`) Theo Chuẩn `AppDialog`, Xóa Lệch Màu Background & Bo Viền Thẻ Log**:
    - **Yêu cầu & Mục tiêu**:
      - Hoàn trả dialog về cấu trúc chuẩn `AppDialog` đồng bộ 100% với hệ thống modal của Trip Budget (`AiPlannerDialog`, `AppConfirmDialog`, `AddExpenseDialog`...).
      - **Khắc phục lỗi lệch màu background**: Loại bỏ hoàn toàn mảng nền xám thô (`#f1f3f6`) gây tương phản gắt với thân dialog trắng. Đưa màu nền container về trong suốt (`transparent`) đồng bộ tuyệt đối với `background.paper` của dialog.
      - **Bo viền thẩm mỹ cho từng log**: Thêm viền bo tròn mềm mại (`borderRadius: 16px`, `border: 1px solid divider`) cho từng thẻ nhật ký, giúp giao diện gọn gàng, có điểm nhấn và phân tách rõ ràng.
      - Tinh chỉnh action badge mềm mại (`borderRadius: 8px`, pastel alpha fill), avatar định danh hài hòa với theme thương hiệu.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Tái cấu trúc trên nền tảng `AppDialog`**:
        - Icon tròn vuông 12px màu `primary.main`, Display font `h2` kèm subtitle `description`.
        - Nút đóng footer `AppButton intent="secondary"` trong `DialogActions` chuẩn mực.
        - Khung dialog `maxWidth="md"` rộng rãi, thoáng đãng.
      - **Xử lý nền & Viền thẻ (Card Border & Background Architecture)**:
        - Sử dụng component `<Box>` với `borderRadius: '16px'`, `bgcolor: 'background.paper'`, `border: '1px solid'` theo `theme.palette.divider` (`rgba(30, 58, 138, 0.12)`).
        - `boxShadow: '0 1px 4px rgba(...)'` nhẹ nhàng, hover đổi viền `primary.light` và nền xanh nhạt 2% `alpha(theme.palette.primary.main, 0.02)`.
        - Tránh hoàn toàn việc dùng `Card` mặc định bị ảnh hưởng bởi global shadow lớn (`boxShadow: 0 24px 70px`).
      - **Tối ưu danh sách cuộn**:
        - `flexShrink: 0`, `width: '100%'`, `boxSizing: 'border-box'` loại bỏ hoàn toàn lỗi co rút thẻ.
        - Thanh cuộn tùy chỉnh 6px bo góc mềm mại, không che lấp viền ngoài thẻ.
      - **Tuân thủ quy chuẩn Spacing & Layout**:
        - 100% khoảng cách được điều phối qua `gap` và `Stack spacing`. Không sử dụng `margin`, `mt`, `mb`.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

43. **Tối Ưu Kích Thước & Trải Nghiệm Responsive Cho Header Kế Hoạch (`PlanHeader.tsx`)**:
    - **Yêu cầu & Mục tiêu**:
      - Trên màn hình di động (mobile viewport), các nút thao tác (Lịch sử thay đổi, Chia sẻ, Chuẩn bị hành lý, AI Kế hoạch) trước đây bị quá khổ (desktop size `minHeight: 44px`, font lớn, chiếm hết không gian chiều dọc).
      - Thu gọn kích thước nút, font chữ và khoảng cách (spacing/gap) phù hợp với chuẩn UI mobile (app-like layout), tạo bố cục 2 cột cân xứng, gọn gàng, giảm hơn 35% chiều cao chiếm dụng trên màn hình nhỏ.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Responsive Button Sizing (`secondaryBtnSx`, `primaryBtnSx`)**:
        - Chiều cao: `minHeight: { xs: '36px', sm: '40px' }` (giảm từ 44px xuống 36px trên mobile).
        - Đệm ngang: `px: { xs: 1.25, sm: 2 }` (10px trên mobile, 16px trên desktop).
        - Cỡ chữ: `fontSize: { xs: '12px', sm: '13px' }`, `fontWeight: 700`, `whiteSpace: 'nowrap'`.
        - Bo viền: `borderRadius: { xs: '10px', sm: '12px' }`.
        - Cỡ icon: `fontSize: { xs: '16px', sm: '18px' }` tương xứng với cỡ chữ.
      - **Bố cục 2 cột linh hoạt (2-Column Grid on Mobile)**:
        - `flex: { xs: '1 1 calc(50% - 4px)', sm: 'initial' }` và `gap: { xs: 1, sm: 1.25 }`.
        - Trên mobile, 4 nút phụ tự động chia đều thành 2 hàng $\times$ 2 cột cân bằng, vừa vặn không bị tràn mép.
        - Nút hành động chính ("Thêm hoạt động"): `flex: { xs: '1 1 100%', sm: 'initial' }`, `minHeight: { xs: '38px', sm: '40px' }`, nổi bật làm thanh CTA chính ở dưới cùng.
      - **Typography & Header Title Responsive**:
        - Tiêu đề: `fontSize: { xs: '20px', sm: '26px', md: '28px' }`.
        - Dòng metadata: `fontSize: { xs: '11.5px', sm: '12.5px' }`, `rowGap: 0.25`, tự động ngắt dòng nhẹ nhàng khi màn hình hẹp.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

44. **Loại Bỏ Hoàn Toàn Bóng Đổ (`boxShadow: 'none'`) Trong Modal Chia Sẻ Chuyến Đi (`ShareTripDialog.tsx`)**:
    - **Yêu cầu & Mục tiêu**:
      - Loại bỏ bóng đổ (`boxShadow`) bao quanh các thẻ chọn quyền truy cập (Riêng tư / Công khai) và ô liên kết chia sẻ trong modal "Chia sẻ chuyến đi", đảm bảo giao diện phẳng (flat design), màu nền đồng bộ tuyệt đối với thân dialog và không bị quầng xám bao quanh.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - Thay thế toàn bộ thẻ `<Card variant="outlined">` sang component `<Box>` chuyên dụng để loại bỏ triệt để bóng đổ mặc định kế thừa từ theme (`boxShadow: '0 24px 70px ...'`).
      - Cấu hình `boxShadow: 'none'` cho thẻ quyền Riêng tư, thẻ quyền Công khai và khung liên kết chia sẻ (cả trạng thái thường lẫn khi `&:hover`).
      - Giữ nguyên viền nét `border: '1px solid'`, bo góc `borderRadius: '14px'`, phân tách trạng thái active (`primary.main`) và inactive (`divider`) rõ ràng.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

45. **Rà Soát Toàn Diện Frontend & Chuẩn Hóa 100% Theo Quy Chuẩn `AGENTS.md`**:
    - **Yêu cầu & Mục tiêu**:
      - Rà soát toàn bộ codebase Frontend (`trip-budget-web/src`), đối chiếu nghiêm ngặt với các tiêu chuẩn trong `AGENTS.md` (Quy tắc Container owns spacing, cấm child margins `m`, `mt`, `mb`; quy tắc đơn vị CSS pixels thay vì `em`/`rem`; chuẩn Flat UI cho Modal Dialogs không bóng đổ; loại bỏ cảnh báo lint và type check).
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Chuẩn hóa Container Owns Spacing (Loại bỏ triệt để Child Margins)**:
        - `AppConfirmDialog.tsx`: Loại bỏ `mb: 2` trên icon, `mb: 1` trên title và `mb: 3` trên content; chuyển sang container `<Box sx={{ gap: 1.5 }}>` điều phối toàn bộ khoảng cách giữa các phần tử con.
        - `ShareTripDialog.tsx`: Loại bỏ `component="fieldset"` và `component="legend"` trên `FormControl` và `FormLabel` (do đặc tả HTML browser không cho phép `<legend>` tham gia Flex formatting context của `<fieldset>`, gây mất hiệu lực thuộc tính `gap`), chuyển về `<div>` flexbox chuẩn với `gap: 1.25`, loại bỏ hoàn toàn `mb: 1.5`, `mb: 1`, `mt: 0.25`, `mt: 0.75`.
        - `DayTimelineList.tsx`: Thêm `gap: 2` trên container chính, loại bỏ `mb: 2` trên thanh tiêu đề ngày.
        - `ExpenseDetailDialog.tsx`: Thêm `display: 'flex', flexDirection: 'column', gap: 1.5` trên khối tóm tắt, loại bỏ `mb: 1.5`.
      - **Chuẩn hóa đơn vị đo lường (Pixels over EM/REM)**:
        - `ExpenseDetailDialog.tsx`: Chuyển đổi toàn bộ `letterSpacing: '0.05em'` sang đơn vị pixel chuẩn `letterSpacing: '0.5px'`.
      - **Đồng bộ hóa Modal Flat UI & Khử bóng đổ**:
        - Đảm bảo toàn bộ các dialog trong hệ thống (`AppDialog`, `AppConfirmDialog`, `ShareTripDialog`, `ActivityLogDialog`) đều phẳng, không bị bóng đen thô ráp của theme `MuiCard` làm ô nhiễm nền.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> 0 errors, 0 warnings.

46. **Tích Hợp Trực Tiếp AI Receipt Scanner Vào Frontend Next.js BFF & Form Chi Tiêu (`AddExpenseForm.tsx`)**:
    - **Yêu cầu & Mục tiêu**:
      - Cho phép người dùng tải lên hình ảnh biên lai/hóa đơn hoặc file PDF hóa đơn điện tử (VAT/vé máy bay/booking) ngay trong form thêm chi tiêu (`AddExpenseDialog` -> `AddExpenseForm.tsx`).
      - AI tự động trích xuất: Tên người bán/quán (`merchant_name` -> `title`), số tiền (`amount`), danh mục (`category`), ngày chi tiêu (`expense_date`), và danh sách line-items/ghi chú (`raw_text` -> `note`).
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **BFF Route Handler (`src/app/api/ai/scan-receipt/route.ts`)**:
        - Xác thực phiên làm việc qua HttpOnly cookie `access_token`.
        - Nhận `multipart/form-data`, chuyển tiếp an toàn sang Python microservice (`POST http://localhost:8000/api/ai/scan-receipt`) kèm header bảo mật `X-Internal-API-Key`.
        - Giữ kín hoàn toàn API Key và URL microservice ở phía server BFF, không bao giờ lộ ra trình duyệt.
      - **Hook Tái Sử Dụng (`src/features/expense/hooks/useScanReceipt.ts`)**:
        - Sử dụng `useMutationPost` từ base layer, thiết lập `mutationKey: ['receipt', 'scan']`, tự động đính kèm `Content-Type: multipart/form-data`.
      - **Giao Diện Quét Hóa Đơn (`AddExpenseForm.tsx`)**:
        - Thiết kế banner quét hóa đơn phẳng, viền nét đứt (`border: '1px dashed'`), bo góc `12px`, màu nền tương phản nhẹ nhàng theo theme (`rgba(37, 99, 235, 0.04)`).
        - Sử dụng component `AppButton intent="secondary"` với icon `DocumentScannerOutlinedIcon`, hỗ trợ trạng thái `loading` và tự động hiển thị alert phản hồi độ tin cậy (`confidence` %).
        - Tuân thủ nghiêm ngặt quy tắc Container owns spacing (Flexbox `gap: 1.5`, không dùng child margins), đa ngôn ngữ 100% (`messages/vi.json`, `messages/en.json`).
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> **0 errors, 0 warnings**.

47. **Xây Dựng Component Chụp Ảnh Trực Tiếp Bằng Camera (`CameraCaptureDialog.tsx`) & Đóng Gói `ReceiptScanBanner.tsx`**:
    - **Yêu cầu & Mục tiêu**:
      - Giải quyết triệt để vấn đề thẻ `<input type="file">` trên máy tính/laptop và một số trình duyệt không mở được camera/webcam để chụp ảnh trực tiếp.
      - Tách riêng 2 hành vi rõ ràng: "Chụp ảnh" (mở camera trực tiếp với khung ngắm viewfinder) và "Tải file" (chọn ảnh/PDF từ thiết bị).
      - Áp dụng 100% màu theo Theme tokens (`action.hover`, `action.selected`, `primary.main`, `divider`), loại bỏ hoàn toàn các mã màu cứng `rgba(...)`.
      - Ẩn banner thông báo thành công rườm rà, tự động điền dữ liệu trực tiếp vào form.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Component Camera Trực Tiếp (`CameraCaptureDialog.tsx`)**:
        - Ứng dụng WebRTC API (`navigator.mediaDevices.getUserMedia`) hiển thị luồng video thời gian thực với độ phân giải tối ưu (1920x1080).
        - Khung ngắm Viewfinder trực quan với đường viền nét đứt hướng dẫn canh hóa đơn.
        - Hỗ trợ đổi camera trước/sau (`facingMode: 'environment' | 'user'`), nút chụp tròn nổi bật.
        - Màn hình xem trước ảnh chụp với 2 lựa chọn: "Chụp lại" hoặc "Quét ảnh này".
        - Tự động ngắt toàn bộ track (`track.stop()`) ngay khi đóng dialog để tắt đèn camera phần cứng và giải phóng bộ nhớ.
      - **Đóng Gói Reusable Banner (`ReceiptScanBanner.tsx`)**:
        - Tách rời toàn bộ logic quét hóa đơn ra khỏi `AddExpenseForm.tsx`.
        - Pattern chuẩn Material UI: `AppButton component="label"` kết hợp `VisuallyHiddenInput` cho tải file, và `AppButton` gọi `CameraCaptureDialog` cho chụp ảnh trực tiếp.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> **0 errors, 0 warnings**.

48. **Xóa Bỏ Triệt Để Fallback Hardcode Secret Key Ra Khỏi Source Code Toàn Bộ Hệ Thống**:
    - **Yêu cầu & Mục tiêu**:
      - Loại bỏ hoàn toàn mọi secret key dev / fallback chuỗi mặc định (`tb_sec_dev_internal_key_2026`) ra khỏi toàn bộ mã nguồn (`tripbudget-ai`, `trip-budget-web`, `tripbudget-core`).
      - Bắt buộc các service phải đọc secret qua biến môi trường (`INTERNAL_API_KEY`, `AI_SERVICE_INTERNAL_KEY`, `AI_SERVICE_API_KEY`).
      - Nếu môi trường thiếu biến cấu hình, hệ thống lập tức ném lỗi 500 (Internal Server Error) chỉ rõ biến môi trường bị thiếu, không âm thầm chạy với key rò rỉ trong git repository.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Python AI Microservice (`tripbudget-ai/app/core/security.py`)**:
        - Bỏ hằng số `DEFAULT_DEV_INTERNAL_KEY`.
        - Đọc `os.getenv("INTERNAL_API_KEY", "").strip()`. Nếu rỗng, ném `HTTPException(500, detail="Server configuration error: 'INTERNAL_API_KEY' environment variable is not configured.")`.
      - **Next.js BFF Handler (`trip-budget-web/src/app/api/ai/scan-receipt/route.ts`)**:
        - Bỏ fallback key `tb_sec_dev_internal_key_2026`.
        - Đọc `AI_SERVICE_INTERNAL_KEY = process.env.AI_SERVICE_INTERNAL_KEY || process.env.NEXT_PUBLIC_AI_SERVICE_INTERNAL_KEY`.
        - Nếu biến môi trường chưa được thiết lập, trả về HTTP 500 kèm log lỗi chi tiết phía server.
      - **Java Spring Boot Core (`tripbudget-core`)**:
        - Cập nhật `application.yml` thành `api-key: ${AI_SERVICE_API_KEY:}` (loại bỏ giá trị mặc định trong yml).
        - Cập nhật `AiPlanService.java` thành `@Value("${ai.service.api-key:}")` và thêm validation `isBlank()` ném `ResponseStatusException(500)` nếu chưa có cấu hình.
    - **Kiểm thử chất lượng**:
      - `grep -rn "tb_sec_dev_internal_key"` trên toàn bộ source code -> **0 kết quả**.
      - `tsc --noEmit && npm run lint` -> **0 errors, 0 warnings**.
      - `mvn compile -o -DskipTests` -> **BUILD SUCCESS**.

49. **Tái Thiết Kế Toàn Diện UX-UI Theo Layout Khám Phá & Danh Mục Thẻ Hiện Đại (Tham Chiếu 68Lane)**:
    - **Yêu cầu & Mục tiêu**:
      - Điều chỉnh giao diện theo mẫu tham khảo (layout 68Lane discovery) nhưng **giữ nguyên 100% màu sắc theme của TripBudget** (`#1E3A8A` dark blue, `#0EA5E9` sky blue, divider, background paper/default).
      - Chuyển đổi UX/UI của trang Chuyến đi (`/trips`) từ bảng thuần túy sang **lưới thẻ du lịch (Card Grid Catalog)** kết hợp thanh tìm kiếm dạng viên thuốc (Pill Search Bar), bộ lọc dropdown nhanh (Điểm đến, Trạng thái, Tiền tệ), thanh gợi ý từ khóa (Quick Tags Chip), và bộ chuyển đổi hiển thị (Lưới ⊞ vs Bảng ☰).
      - Nâng cấp Sidebar: Nút điều hướng active dạng viên thuốc (Pill shape), phân nhóm danh mục ("ĐIỀU HƯỚNG CHÍNH", "CÁ NHÂN & TIỆN ÍCH"), đính kèm badge "MỚI" cho Quét hóa đơn và Trợ lý AI.
      - Nâng cấp TopBar: Bổ sung chuông thông báo (Notification bell with dot badge), nút `+ Tạo chuyến đi` bo tròn viên thuốc nổi bật.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Helper Hình Ảnh Điểm Đến (`src/features/trip/utils/destinationImages.ts`)**:
        - Ánh xạ tự động các điểm đến nổi tiếng (Đà Nẵng, Đà Lạt, Hà Nội, TP.HCM, Phú Quốc, Sapa, Hội An, Nha Trang, Tokyo, Bangkok, Paris...) sang ảnh bìa du lịch chất lượng cao (Unsplash CDN tối ưu).
        - Hỗ trợ placeholder "Chưa có ảnh" chuẩn theo mẫu thẻ thứ 6 trong ảnh tham khảo khi không có điểm đến hoặc ảnh lỗi.
        - Tiện ích tính toán số ngày lưu trú (`calculateTripDays`).
      - **Thẻ Chuyến Đi Hiện Đại (`src/features/trip/components/my-trips/TripCardItem.tsx`)**:
        - Thiết kế thẻ tỉ lệ ảnh 16:10, hiệu ứng hover zoom ảnh và nâng thẻ mượt mà (`translateY(-3px)`, shadow theo theme).
        - Overlay góc ảnh: Chip trạng thái (`TripStatusChip`) góc trên trái, nút đánh dấu / chọn chuyến đi góc trên phải, huy hiệu thời lượng `📷 X ngày` góc dưới phải với nền kính mờ.
        - Thân thẻ: Nổi bật số tiền / tiền tệ chính bằng màu `primary.main`, khoảng ngày khởi hành, tiêu đề in đậm kèm thời lượng đêm/ngày, dòng vị trí `📍 Điểm đến`, và chân thẻ với nút "Mở" + menu 3 chấm (Sửa/Xóa).
      - **Thanh Tìm Kiếm & Lọc Toàn Diện (`src/features/trip/components/my-trips/TripFilterBar.tsx`)**:
        - Input tìm kiếm pill (`borderRadius: '9999px'`), 3 dropdown bộ lọc khu vực, trạng thái, tiền tệ.
        - Thanh tag gợi ý nhanh: `Gần / Gợi ý:` `[Tất cả]`, `[Đà Nẵng]`, `[Đà Lạt]`, `[Hà Nội]`, `[Phú Quốc]`, `[Sapa]`... bấm vào lọc ngay lập tức.
        - Dòng tóm tắt số lượng (`X kết quả`), dropdown sắp xếp (`Mới nhất`, `Cũ nhất`, `Tên A-Z`, `Điểm đến`), và `ToggleButtonGroup` chuyển đổi Grid/Table.
      - **Lưới Thẻ Đáp Ứng (`src/features/trip/components/my-trips/TripCardGrid.tsx`)**:
        - Grid responsive: 1 cột (mobile), 2 cột (tablet), 3 cột (desktop nhỏ), 4 cột (desktop lớn).
        - Hỗ trợ Skeleton loading và Empty state trực quan.
      - **Sidebar Navigation (`SidebarMenu.tsx`, `SidebarBrand.tsx`, `config.tsx`)**:
        - Menu active dạng viên thuốc `borderRadius: '9999px'`, màu nền `primary.main`, chữ và icon `primary.contrastText`.
        - Phân vùng menu với tiêu đề chữ hoa "Cá nhân & Tiện ích", gắn badge đỏ "MỚI" cho Quét hóa đơn và Trợ lý AI.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> **0 errors, 0 warnings**.

50. **Tối Ưu Hóa Kích Thước Nhập Liệu (Compact Filters) & Đáp Ứng Toàn Diện Đa Màn Hình (Full Responsive)**:
    - **Yêu cầu & Mục tiêu**:
      - Giải quyết triệt để tình trạng các ô input và component lọc trên trang Chuyến đi (`/trips`) bị quá khổ (oversized) do theme áp `minHeight: 50` mặc định.
      - Tinh chỉnh kích thước gọn gàng, thanh thoát (`height: 38px`, `fontSize: 13px`), căn chỉnh tỉ lệ hài hòa giữa thanh tìm kiếm và các dropdown lọc.
      - Tối ưu hóa hiển thị Responsive toàn diện từ Mobile (360px - 480px), Tablet (600px - 900px), đến Desktop màn hình rộng (> 1200px).
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Thanh Tìm Kiếm & Lọc Gọn Nhẹ (`TripFilterBar.tsx`)**:
        - Ghi đè `minHeight: '38px !important'`, `height: 38`, `& .MuiOutlinedInput-input: { py: '8px !important' }`, bo góc `10px` thanh thoát.
        - 3 dropdown bộ lọc (`Khu vực`, `Trạng thái`, `Tiền tệ`): Thu gọn `height: 38px`, `fontSize: 13px`, thêm `KeyboardArrowDownRoundedIcon` nhỏ gọn, đổi nền và viền sang `action.selected` + `primary.main` khi có bộ lọc kích hoạt.
        - Trên Mobile (`xs`): Phân bố linh hoạt theo lưới tự co giãn, không bị tràn ngang hay vỡ layout.
        - Dải tag gợi ý (`Gợi ý:`): Chiều cao `26px`, font chữ `11.5px`, bo góc `6px`, hỗ trợ cuộn ngang mượt mà với cảm ứng di động (`WebkitOverflowScrolling: 'touch'`).
        - Dòng sắp xếp & chuyển chế độ: Đưa về chiều cao `32px`, tự động căn chỉnh khoảng cách hợp lý trên màn hình nhỏ.
      - **Lưới Thẻ Du Lịch Co Giãn Tự Động (`TripCardGrid.tsx`)**:
        - Áp dụng `gridTemplateColumns: { xs: '1fr', sm: 'repeat(auto-fill, minmax(250px, 1fr))' }` kết hợp khoảng cách `gap: { xs: 1.5, sm: 2, md: 2.5 }`.
        - Không cố định số cột cứng ngắc gây bó hẹp thẻ; thẻ luôn duy trì độ rộng lý tưởng từ 250px đến 350px ở mọi độ phân giải.
      - **Thẻ Chuyến Đi Cân Đối (`TripCardItem.tsx`)**:
        - Chuẩn hóa tỉ lệ ảnh bìa 16:9 (`pt: '56.25%'`), bo góc `14px`, padding `1.75` vừa vặn.
        - Tinh chỉnh font size: Tiền tệ `15px`, Tiêu đề `14px`, chi tiết `11.5px`, nút hành động `height: 28px`.
      - **TopBar & Phân Trang Di Động (`AppTopBar.tsx`, `TripTablePagination.tsx`, `MyTripsHeader.tsx`)**:
        - Nút `+ Tạo chuyến đi` trên TopBar tự động hiển thị gọn `+ Tạo` trên mobile và đầy đủ trên desktop.
        - Phân trang `TablePagination`: Tối ưu padding và ẩn bớt label rườm rà trên màn hình điện thoại.
    - **Kiểm thử chất lượng**:
51. **Chuẩn Hóa Base Components Cho Filter UI & Reusable Tag Chips (`AppFilterChip`, `AppSelect`, `AppTextField`)**:
    - **Yêu cầu & Mục tiêu**:
      - Bám sát tôn chỉ kiến trúc của `AGENTS.md`: Tái sử dụng tối đa và mở rộng các base UI component tại `@/base/components/ui`, tuyệt đối không viết code MUI thô (ad-hoc) rải rác trong các feature components.
      - Xử lý triệt để lỗi icon mũi tên đè lên chữ trong `<Select>` (`pr: '34px !important'`) và rút gọn nhãn hiển thị.
      - Tạo mới base component `AppFilterChip` và `AppFilterChipGroup` để tái sử dụng toàn diện cho các dải thẻ lọc / tag gợi ý trên toàn dự án.
      - Nâng cấp `AppSelect` hỗ trợ các biến thể `variantType: 'form' | 'filter' | 'compact'`, tích hợp checkmark icon và active highlight theo theme.
      - Nâng cấp `AppTextField` hỗ trợ `variantType: 'search'` với chiều cao 38px, bo góc và padding chuẩn mực.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Thẻ Tag Lọc Tái Sử Dụng (`AppFilterChip.tsx`)**:
        - Xuất khẩu `AppFilterChip`: Thẻ chip đơn hỗ trợ hiển thị nhãn, icon, badge đếm số lượng (`count`), trạng thái active với màu `primary.main`, hover và transition mượt mà.
        - Xuất khẩu `AppFilterChipGroup`: Dải container tự động cuộn ngang mượt mà trên mobile (`touch scroll`, ẩn scrollbar), hỗ trợ tùy chọn "Tất cả" (`showAll`, `allLabel`, `allValue`), callback chọn/bỏ chọn (`onChange`).
      - **Select Dropdown Đa Dạng Hóa (`AppSelect.tsx`)**:
        - Bổ sung `variantType='filter'`: Tự động nhận diện trạng thái lọc (`isFiltered`), hiển thị nhãn mặc định khi rỗng hoặc nhãn đã chọn khi kích hoạt, icon checkmark `<CheckRoundedIcon />` cạnh mục đang chọn trong dropdown.
        - Khắc phục triệt để va chạm icon: Cố định `pr: '34px !important'` trên `.MuiSelect-select`, đảm bảo văn bản không bao giờ bị đè bởi chevron arrow.
        - Bổ sung `variantType='compact'`: Phù hợp cho dropdown sắp xếp (Sort) hoặc chuyển số dòng phân trang với chiều cao 32px thanh lịch.
      - **Input Tìm Kiếm Chuẩn Hóa (`AppTextField.tsx`)**:
        - Thêm thuộc tính `variantType='search'`: Tự động cấu hình kích thước 38px, font 13px, bo góc 10px, loại bỏ ảnh hưởng từ `minHeight: 50` của theme toàn cục.
      - **Tái Cấu Trúc Toàn Bộ `TripFilterBar.tsx`**:
        - Xóa bỏ hoàn toàn các hook quản lý menu anchor thủ công và các thẻ MUI thô.
        - Tiêu thụ trực tiếp `AppTextField`, `AppSelect` (`filter` & `compact`), và `AppFilterChipGroup`. Code sạch, ngắn gọn, dễ bảo trì.
52. **Tối Giản Hóa Xử Lý Bộ Lọc (Unified Filter State & Handlers Refactor)**:
    - **Yêu cầu & Mục tiêu**:
      - Bám sát tôn chỉ kiến trúc của `AGENTS.md`: Loại bỏ code smell truyền quá nhiều props và các hàm handle con trùng lặp (`handleSearchChange`, `handleDestinationChange`, `handleStatusChange`, `handleCurrencyChange`) từ `MyTrips` xuống `TripFilterBar`.
      - Đồng nhất dữ liệu filter thành 1 object `TripFilterValues` và 1 hàm dispatch `handleFilterUpdate(patch: Partial<TripFilterValues>)`.
      - Giữ nguyên 100% layout UI và các nút bấm chuẩn không bị xáo trộn.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Đồng Nhất Interface Props (`TripFilterBar.tsx`)**:
        - Định nghĩa interface `TripFilterValues` gồm 4 trường (`search`, `destination`, `status`, `currency`).
        - Thay thế toàn bộ các props rời rạc bằng `filters: TripFilterValues` và `onFilterChange: (patch: Partial<TripFilterValues>) => void`.
      - **Tối Giản Hóa Component Cha (`MyTrips.tsx`)**:
        - Tạo `filterValues` được `useMemo` an toàn từ state `filters`.
        - Xóa bỏ hoàn toàn 4 hàm `useCallback` riêng lẻ (~50 dòng code boilerplate), thay thế bằng duy nhất 1 hàm `handleFilterUpdate` xử lý cập nhật state linh hoạt theo từng key.
        - Gọi `<TripFilterBar filters={filterValues} onFilterChange={handleFilterUpdate} ... />` sạch sẽ, rõ ràng.
53. **Đồng Bộ Phân Trang Đánh Số 1, 2, 3... Cho Cả Grid Và List/Table (`TripGridPagination.tsx` & `AppTablePagination.tsx`)**:
    - **Yêu cầu & Mục tiêu**:
      - Bám sát tôn chỉ kiến trúc của `AGENTS.md`: Chuyển đổi toàn diện cơ chế phân trang ở **cả 2 chế độ Grid (Lưới thẻ) và List/Table (Bảng)** từ cơ chế điều hướng 2 mũi tên `< >` sang **dãy nút số trang trực quan `1, 2, 3...`**.
      - Tích hợp bộ chọn số lượng dòng/thẻ mỗi trang bằng `AppSelect variantType="compact"` (`6, 12, 24 / trang` cho Grid và `5, 10, 20, 50 / trang` cho Table).
      - Dòng tóm tắt kết quả chuyên nghiệp: `{from} – {to} trên {totalCount}`.
      - Nút trang active được tô màu thương hiệu `primary.main`, bo góc `8px`, hiệu ứng hover êm ái.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Nâng cấp `AppTablePagination.tsx` (Dành cho List/Table)**:
        - Thay thế toàn bộ component `TablePagination` cũ của MUI bằng layout kết hợp: Dòng tóm tắt + `AppSelect variantType="compact"` bên trái và `Pagination` số trang của MUI bên phải.
        - Tự động áp dụng cho tất cả các bảng dữ liệu trên toàn dự án (`TripTable`, `ExpenseTable`...).
      - **Hoàn thiện `TripGridPagination.tsx` (Dành cho Grid)**:
        - Đồng bộ phong cách hiển thị số trang `1, 2, 3...`, kích thước cân đối, loại bỏ wrapper viền kép.
    - **Kiểm thử chất lượng**:
      - `export PATH="/home/hanbiro/.nvm/versions/node/v20.20.2/bin:$PATH" && npx tsc --noEmit && npm run lint` -> **0 errors, 0 warnings**.

54. **Tính Năng Tải Ảnh Bìa Chuyến Đi & Hiển Thị Đồ Họa Dạng Thẻ Grid (Trip Cover Image Upload & Grid Display)**:
    - **Yêu cầu & Mục tiêu**:
      - Cho phép người dùng tải ảnh từ máy tính (JPG, PNG, WebP) làm ảnh bìa cho chuyến đi (`coverUrl`).
      - Hiển thị ảnh bìa trên thẻ Grid (`TripCardItem.tsx`) theo tỉ lệ chuẩn 16:9 với hiệu ứng hover zoom mượt mà.
      - Nếu chưa có ảnh bìa, hiển thị placeholder "Chưa có ảnh" chuẩn mực với icon máy ảnh.
      - Hỗ trợ đổi hoặc tải ảnh bìa trực tiếp ngay trên thẻ chuyến đi ở chế độ Grid (Hover overlay `📷 Đổi ảnh bìa`, hoặc click vào vùng trống "Tải ảnh bìa lên", hoặc chọn từ menu thao tác 3 chấm `AppActionMenu`).
      - Hỗ trợ tải/đổi/xóa ảnh bìa trong cả form tạo chuyến đi (`CreateTripDialog.tsx`) và form chỉnh sửa (`EditTripForm.tsx`).
      - Tối ưu hóa dung lượng: Nén ảnh tự động bằng HTML5 Canvas API xuống tỉ lệ và chất lượng lý tưởng (~50-100KB), lưu trữ đồng bộ mượt mà qua `useSyncExternalStore` mà không gây re-render thừa hoặc vi phạm quy tắc React Hooks.
    - **Kiến trúc triển khai & Giải pháp kỹ thuật**:
      - **Tiện ích Nén & Đồng Bộ Bộ Nhớ Trình Duyệt (`src/features/trip/utils/tripCoverStorage.ts`)**:
        - `compressImageFile(file, maxWidth, maxHeight, quality)`: Nén ảnh client-side bằng Canvas API trước khi lưu trữ, chống tràn quota `localStorage`.
        - `getTripCover`, `setTripCover`, `removeTripCover`: Quản lý lưu trữ với khóa `tb_trip_cover_{id}`, phát sự kiện toàn cục `tb_trip_cover_changed`.
        - `useTripCover(tripId, initialCoverUrl)`: Hook đồng bộ ảnh bìa phản ứng tức thì (Reactive) sử dụng `useSyncExternalStore` của React 18, đảm bảo 0 lỗi cascading render và cập nhật tức thì trên mọi thẻ trong trang.
      - **Component Tải Ảnh Tái Sử Dụng (`src/features/trip/components/TripCoverUploader.tsx`)**:
        - Giao diện kéo thả (Drag & Drop) hoặc click để chọn ảnh, kiểm tra định dạng và dung lượng tối đa 5MB.
        - Hiển thị xem trước (Preview) 16:9 với các nút "Đổi ảnh" và "Xóa ảnh" trực quan.
      - **Tích Hợp Thẻ Lưới (`TripCardItem.tsx`)**:
        - Hiển thị `coverUrl` thực tế với `objectFit: 'cover'`.
        - Hover overlay dành cho chủ chuyến đi (`isOwner`): Nút bo tròn viên thuốc kính mờ `📷 Đổi ảnh bìa`.
        - Placeholder "Tải ảnh bìa lên" hỗ trợ click mở hộp thoại chọn file tức thì.
        - Menu 3 chấm bổ sung 2 hành động: "Đổi ảnh bìa" và "Xóa ảnh bìa" (kèm toast thông báo kết quả).
      - **Tích Hợp Form Tạo & Chỉnh Sửa Chuyến Đi (`CreateTripDialog.tsx`, `EditTripForm.tsx`)**:
        - Nhúng `TripCoverUploader` vào luồng tạo và cập nhật chuyến đi, cập nhật state và đồng bộ lưu trữ khi thành công.
      - **Cập Nhật Types & Localization (`types/index.ts`, `messages/vi.json`, `messages/en.json`)**:
        - Thêm trường `coverUrl?: string | null` vào `Trip`, `CreateTripPayload`, `UpdateTripPayload`.
        - Bổ sung chuỗi ngôn ngữ đầy đủ cho cả tiếng Việt và tiếng Anh.
      - **Database Migration (`tripbudget-core/src/main/resources/db/migration/V3__add_cover_url_to_trips.sql`)**:
        - Cung cấp script migration sẵn sàng cho backend core: `ALTER TABLE trip_core.trips ADD COLUMN IF NOT EXISTS cover_url TEXT;`.
    - **Kiểm thử chất lượng**:
      - `npx tsc --noEmit && npm run lint` -> **0 errors, 0 warnings**.
55. **Lazy Load (Infinite Scroll) Cho Nhật Ký Hoạt Động & Timeline Hoạt Động Theo Ngày**:
    - **Backend (`tripbudget-core`)**:
      - `GET /trip/{tripId}/plan/activities/logs?page=&size=` (mặc định `size=20`, tối đa 100) trả `PageResponse<PlanActivityLogResponse>` (sort `createdAt DESC, id DESC`).
      - `GET /trip/{tripId}/plan/days/{dayId}/activities?page=&size=` (mặc định `size=10`, tối đa 100) trả `PageResponse<PlanActivityResponse>` kèm `actualSpent`; repository `findPageByDayIdSorted` giữ thứ tự `startTime NULLS LAST, orderIndex, createdAt` + `id` làm tie-breaker.
      - `GET /trip/{tripId}/plan?includeActivities=false`: trả metadata + tổng của từng ngày (`PlanDayResponse.summary`, `activities: []`). Mặc định `true` để giữ tương thích (AI Planner dùng bản đầy đủ).
    - **BFF**: các route `plan`, `plan/activities/logs` forward query params; thêm `GET` cho `plan/days/[dayId]/activities`.
    - **Base dùng chung**:
      - `useInfiniteQueryGet<TItem>` (`src/base/hooks/use-infinite-query-get.ts`): tải theo trang trên `ApiResponse<PageResponse<T>>`, có `fetchNextPage`, `fetchAllPages`, `refetch` (tải lại đúng số trang đã tải để giữ vị trí cuộn), `getItemKey` để loại trùng, bỏ qua response cũ khi đổi key.
      - `AppInfiniteScrollTrigger` (`src/base/components/ui/`): sentinel dùng `IntersectionObserver` (root = viewport, vẫn hoạt động trong container cuộn của dialog).
      - Types `PageResponse<T>`, `PagePagination` trong `src/base/api/types.ts`.
    - **Feature Plan**: `usePlanActivityLogs` chuyển sang infinite; thêm `useDayActivities`; `PlanOverview` gọi overview với `includeActivities: false`, lazy load activities của ngày đang chọn, mở Tối ưu lộ trình sẽ `fetchAllPages` trước; `DayTimelineList` hiển thị tổng từ `PlanDay.totalActivities/totalEstimatedCost`.

### Immediate likely next tasks:

1. **Xuất Báo Cáo Kế Hoạch & Chi Tiêu Chuyến Đi (Export PDF / Excel)**: Xuất file lịch trình du lịch và bảng kê quyết toán chia tiền.
2. **Offline-first & Service Worker Caching**: Hỗ trợ xem lại lịch trình và hóa đơn khi mất kết nối mạng.

### Profile avatar upload integration (2026-10-12)

- Profile uses `AppDialog`, `AppImageUploader`, `AppButton`, `AppTextField`, and `AppToast`. Avatar editing remains enabled; the later full-name editing milestone below supersedes the original avatar-only limitation. Email remains read-only.
- `AppImageUploader` and `useUploadFile` live in base and support future trip-cover integration. JPG/PNG/WebP, max 5 MiB, local preview with object URL cleanup. Selection is local until Save; closing before Save sends no upload.
- Browser calls same-origin BFF through shared Axios/mutation hooks. POST `/api/uploads` forwards multipart; PATCH/DELETE `/api/users/me/avatar` forward to Identity with Bearer token read from HttpOnly cookie. Configure server-only `IDENTITY_SERVICE_URL` (base URL without `/api`); legacy environment name is a compatibility fallback.
- BFF bounds multipart buffering to 5 MiB + 64 KiB, checks file and purpose, and forwards upstream statuses including 401 for existing refresh flow. Identity remains responsible for actual file-content validation, ownership and transaction rules.
- Avatar save uploads first, then attaches uploadId. A failed attach retries the same upload for the same selected File. Mutation response updates UserContext immediately; base query `replaceData` invalidates older in-flight GET responses. Sidebar prefers current context over initial props and uses initials when avatar is absent.
- Dialog dismissal and controls are disabled while saving; errors retain the selection. UI strings exist in VI/EN. Successful save publishes the returned profile to UserContext, refreshes it in the background and closes the dialog; the success toast lives outside the dialog so it remains visible.
- Apply Identity migrations 001 and 002 before use. Trip cover endpoints/UI and automatic Cloudinary cleanup are not part of this frontend change. Failed saves/abandoned pending uploads still require backend cleanup.
- Validation: TypeScript and ESLint; skip smoke test per project instruction. See `walkthrough.md` for manual acceptance steps and deployment configuration.

### Refresh redirect loop fix (2026-10-12)

- Observed Identity ECONNREFUSED during refresh causing client navigation to login while middleware still detected session cookies and redirected back to overview.
- Refresh transport/5xx errors now remain API errors without navigation or cookie deletion. Only definitive 401/403 rejection redirects once to login. Queued requests are marked retried before waiting, limiting each request to one replay.
- Middleware recognizes only access_token and refresh_token, the two cookies actually managed by auth BFF. Refresh BFF prefers server-only IDENTITY_SERVICE_URL and rejects successful responses missing an access token with 502.
- Regression tests: `node tests/auth-refresh.test.mjs` (transport errors, rejected sessions, concurrent 401 requests).

### Trip cover upload integration (2026-10-13)

- Edit trip reuses `AppImageUploader` (`variant="cover"`) and `useUploadFile` (`TRIP_COVER`). Selection stays local until Save; unchanged cover sends no upload; remove uses `removeCover: true`.
- `useUpdateTrip` uploads first, then sends `coverUploadId` with existing PUT `/api/trip/{id}`. Retry retains the upload ID for the same File/trip after a failed update. Dialog dismissal and form controls are disabled throughout upload and save.
- Core retains active-membership/owner-only authorization. `TripCoverService` claims only the caller's `pending` TRIP_COVER upload, takes URL from storage metadata, and marks replaced uploads `delete_pending` within the trip transaction. Current upload ID is idempotent; optimistic trip version conflicts roll back the upload changes.
- Core uploads module encapsulates the existing shared database (`public.uploads`) through UploadRepository/JdbcTemplate in the JPA transaction; no cross-service foreign keys. This creates schema coupling with Identity upload status/purpose names.
- Trip/public-trip responses expose `coverUrl`; trip grid/table render images with fallback. Existing trip refresh subscriptions update the list after saving. VI/EN labels and error/success toast behavior are included.
- Apply `trip-budget/tripbudget-core/src/main/resources/db/migration/V3__add_trip_cover.sql` before starting the updated Core. Core has ddl-auto=validate and no Flyway dependency; this file is not automatically executed. Identity uploads table must already exist.
- TypeScript and targeted ESLint pass; Maven tests pass (13 total, including 6 cover tests). Smoke test skipped by project instruction. Cloudinary cleanup worker and live PostgreSQL/browser acceptance remain deployment verification; see `walkthrough.md`.

### Trip cover enum value fix (2026-10-13)

- Identity `UploadStatusEnum` uses uppercase member names but lowercase persisted values: PENDING=`pending`, ATTACHED=`attached`, DELETE_PENDING=`delete_pending`. Core SQL must use these lowercase values; upload purposes such as TRIP_COVER remain uppercase.
- Fixed TripCoverService attach/cleanup SQL after PostgreSQL rejected uppercase PENDING. Regression assertions now check both attach and cleanup SQL status literals; earlier JdbcTemplate mocks did not catch invalid enum labels. No database enum migration is required.

### Core uploads module refactor (2026-10-13)

- Core now has `uploads/enums/UploadStatus`, `UploadPurpose`, `uploads/repositories/UploadRepository` and `uploads/services/UploadAttachmentService`. TripCoverService coordinates trip state without SQL or JdbcTemplate.
- UploadRepository owns atomic pending claims and cleanup transitions. Status parameters use explicit database values (`pending`, `attached`, `delete_pending`) and PostgreSQL enum casts; purpose uses Identity names. Both operations constrain caller ownership and purpose.
- UploadAttachmentService requires the calling resource transaction (MANDATORY); resource authorization remains in TripService. This preserves one database transaction, while providing a single boundary for future attachment users or a future Identity API adapter.
- Identity remains responsible for file upload/Cloudinary. No new HTTP endpoint or schema migration is introduced by this refactor. Shared database coupling still exists; replacing it with remote claims needs idempotency and failure reconciliation.
- Validation: `mvn test` passes 18 unit tests (6 trip cover, 5 upload module, 7 existing Hashids). Upload repository assertions check ownership/purpose SQL, enum casts and lowercase bound values. No live PostgreSQL integration or smoke test was run.

### Customer navigation layout (2026-10-13)

- The active application shell supersedes the fixed-sidebar examples above: AppShell uses a vertical Flexbox with AppTopBar (including AppTripBar), scrollable main and AppBottomNavigation. Header/bottom navigation occupy normal flow (`flexShrink: 0`); main uses `flex: 1`, `minHeight: 0` and `overflowY: auto`. No positioning, CSS Grid or child margins were introduced for the new layout.
- At the shared 1440px breakpoint navigation is horizontal in the header. Below 1440px, four primary links plus More appear in bottom navigation; More exposes settlement and AI through AppDialog. Both use route definitions from the existing sidebar config and typed navigation IDs/translations. Selected route and nested routes use the shared `isNavigationActive` helper.
- AppTripSwitcher reads existing TripContext: cover/name/date, searchable trip selection, create and all-trips actions, loading/error/retry states. AppTripBar puts member access near the trip and shows sharing settings for its owner. The switcher now queries paginated trip search while open; it does not add budget queries. Existing overview/expense budget displays remain available.
- Header account entry reuses SidebarUser in compact mode and SidebarUserMenu. Shared AppPopover supports normal Tab navigation through profile, locale, theme and logout. Preferences have 44px touch targets. UserContext remains the avatar/profile source.
- AppBrand preserves the user's Trip Plan/AI branding; SidebarBrand re-exports it for existing auth/sidebar consumers. Existing sidebar components are compatibility consumers, not mounted by AppShell. Public/auth/share routes retain their shell exclusion through the existing sidebarDisabledPaths prop.
- All new visible labels/accessibility labels use navigation VI/EN keys. New components live in base, one component per file, arrow/default exports, palette colors and px/Flexbox sizing. AppPageContainer continues to own page spacing; header and body use fluid full width with aligned responsive gutters (12/16/24/32px), without a global maxWidth.
- Viewport allows zoom and uses viewportFit=cover; header, main, bottom bar and fullscreen dialogs handle safe-area insets. Bottom navigation does not overlay page actions.
- AppDialog adds opt-in mobileFullScreen below sm (600px); create/edit trip and profile opt in. CreateTripDialog now uses AppDialog with footer actions and an HTML form association, keeping creation callbacks/validation intact. Confirmation dialogs retain their normal sizing.
- Scope is responsive customer navigation, not installable/offline PWA infrastructure. Validation and manual acceptance are documented in walkthrough.md; skip smoke test as instructed.
- Final validation for customer navigation: TypeScript, full ESLint, 31 navigation translation keys and production build all pass. Build needed an approved rerun outside sandbox to fetch existing Google Fonts. No browser/real-device visual verification was performed; skip smoke test remains in effect.

### Fluid body and unified header refinement (2026-10-13)

- Per user review, removed the global 1440px cap from body/header and combined the former trip row into AppTopBar. Brand and trip controls share a left Flexbox group; avatar remains on the right. AppPageContainer owns responsive page gutters and full body width.
- Overview content uses equal columns from md and 7:5 category/recent columns from xl; mobile stacks them. Banner spacing/heading/donut scale with breakpoints, and long trip names wrap safely.
- AppTripSwitcher has a full-width bordered trigger in its bounded header slot and opens an anchored AppPopover with search, independently scrolling results and footer actions. Result name/destination/dates use separate lines. Mobile uses compact logo/date and places sharing/member controls inside the trip dropdown; desktop shows labeled-accessible icons beside it.
- AppPopover is a shared base primitive also consumed by SidebarUserMenu, with viewport-bounded width/height, keyboard focus via MUI Popover and optional header/footer slots.
- DESKTOP_NAV_BREAKPOINT=1440 is the single source for desktop/bottom-nav visibility, leaving room for trip controls in one header row. This breakpoint does not cap body width.

Validation for the fluid body/unified header refinement: TypeScript, full ESLint and production build pass. Smoke test skipped; visual browser/device acceptance remains the manual review steps above.

### Trip dropdown UI polish (2026-10-13)

- AppPopover header uses 12px gutters matching content/footer and an 8px title/search gap. Heading is 14px; shared account popover has no header and retains its layout.
- Trip search is placeholder-only with explicit aria-label, search adornment, 44px height and clear control. Clearing restores focus to the input. Selected trip rows have an explicit primary border/checkmark; avatars do not shrink, and long names/destinations expose title text.
- Dropdown styling does not change selectTrip; search now uses the backend as described below. TypeScript passes; full ESLint reports no errors and 3 unused-symbol warnings in the unrelated MyBalanceCard.tsx. Smoke test skipped; latest screenshot review is not automated browser verification.

### Backend trip search in switcher (2026-10-13)

- Removed local trip text filtering from AppTripSwitcher. It mounts feature TripSwitcherResults only while the popover is open. useTripSwitcherSearch calls the existing GET /trip/my-trips with search/page/size through the shared BFF and useInfiniteQueryGet. Core TripSpecifications already searches name OR destination, case-insensitively, restricted to ACTIVE, non-deleted membership/trips. No backend endpoint/migration change was needed.
- Shared base useDebouncedValue delays search 300ms; page size is 20 and AppInfiniteScrollTrigger loads subsequent pages. Pending input hides old results, query keys include search/tripsVersion, and existing infinite-query abort/version guards handle stale requests; closing unmounts results and cancels requests/timers. Loading, empty, error/retry and next-page loading states are distinct.
- TripContext now resolves selected IDs missing from its initial 100 trips using useTripDetail. Matching response ID guards against displaying another selection's stale data; failed detail requests are not used as activeTrip. refreshKey=tripsVersion refreshes the selected detail after mutations. Existing selectTrip signature stays unchanged.
- Backend search covers all matching pages, not just the initial context cache; selection outside those 100 trips remains valid. Search loading text exists in VI/EN. Smoke tests remain skipped; see walkthrough.md for validation and manual acceptance.

Backend switcher search validation: TypeScript and production build pass; full ESLint reports 0 errors and the 3 unrelated unused-symbol warnings in MyBalanceCard.tsx. Smoke/browser tests were not run per project instruction.

### Shared debounce audit (2026-10-13)

- MyTrips live top search now debounces 300ms and gates the query while waiting; UI input updates immediately. Table Apply, dropdown/chip filters and sort bypass debounce; empty search clears immediately. Pending/stale results do not leave pagination controls active, and request errors have retry UI.
- DestinationAutocomplete replaces separate fetch/timer paths with useDestinationSearch/useQueryGet. Typed queries debounce, clearing returns popular destinations immediately, stale results are hidden and selected option identity no longer changes when search results arrive.
- LocationAutocompleteInput replaces its local 320ms/raw-Axios path with usePlacesSearch/useQueryGet and the same 300ms hook. Places require two typed characters and include locale in the key; selecting/resetting does not issue an extra lookup. Free-text location entry remains supported.
- Trip switcher already uses shared debounce and remains unchanged. Expense/table filters use explicit Apply; form inputs and route-optimization dropdown actions do not need typing debounce. Timer scheduling for query setup, success toasts and copied indicators is not search debounce.
- Added query metadata and 7 unit regressions for debounce, stale results/errors, cancellation, minimum length, popular reset and stopping loading on error. Unrelated user edits (including MyBalanceCard.tsx) were preserved.

Shared debounce audit validation: 7 unit cases, TypeScript and production build pass; full ESLint has no errors and 3 unrelated MyBalanceCard.tsx unused-symbol warnings. Browser/smoke tests were skipped.

### Shared toast duration (2026-10-13)

- AppToast defaults to autoHideDuration=3000ms for all severities. Existing consumers use this shared default; no feature overrides exist. Keep future toasts on the shared default unless a specific requirement calls for a different duration.
- Snackbar timeout calls the consumer onClose to clear its open/message state. MUI hover/focus/window-blur timer behavior remains unchanged.

Toast duration validation: TypeScript and targeted AppToast ESLint pass. Smoke/browser tests skipped per project instruction.

### First-use policy acceptance (2026-10-15)

- All authenticated application pages, including `/print`, now render inside `UserProvider` → `PolicyAcceptanceGate`. TripProvider and protected UI mount only after `/auth/me` reports a stored acceptance. Login/register, public share and `/legal/{terms,content,privacy}` remain available without acceptance.
- The screen has three unchecked, independently labeled checkboxes; each document opens in AppDialog. All three are required. Decline signs out. Acceptance uses shared Axios/mutation hooks; errors preserve choices, controls are disabled during save/logout, and the returned profile updates UserContext immediately.
- Identity owns POST `/api/users/me/policies/accept`, authenticates the caller and validates explicit true for terms/content/privacy, exact published version and VI/EN locale. An atomic conditional update stores the first server timestamp/version/locale and preserves them on retries. No user ID or timestamp is accepted from the browser. Auth profile/login/Google/OTP and avatar responses all include acceptance metadata.
- Apply `trip-budget/tripbudget-identity/migrations/002__add_policy_acceptance.sql` to the shared database BEFORE deploying updated Identity/Core. It adds nullable acceptance columns plus a completeness constraint. Both services use manual schema migration; this file does not auto-run. Existing accounts start unaccepted and must confirm once, too.
- Identity JwtAuthGuard blocks protected business APIs with 403 `POLICY_ACCEPTANCE_REQUIRED`. Auth endpoints (including me/refresh/logout) and the authenticated acceptance endpoint are exempt from the consent requirement. Core PolicyAcceptanceFilter runs after JWT/session validation and reads acceptance from public.users using the existing shared-database boundary. Anonymous public reads continue normally. AI receipt/map BFF endpoints independently validate session and acceptance with Identity before calling external services; outages fail closed.
- `POLICY_VERSION='2026-10-14'` identifies the three documents together and must match between frontend and Identity. First acceptance is the current requirement: previously accepted versions remain valid; automatic re-consent and an acceptance history are NOT implemented. Keep published content immutable and archive it before replacing versions. A server/frontend version mismatch blocks new acceptance.
- Policy content in messages/vi.json and en.json is starter product copy, not finalized operator policy. Before release, confirm operator identity/support contact, actual data processing/retention/deletion, provider details and final text. These cannot be inferred from the repo. The UI never forces a camera or AI permission, and privacy is labeled as read/acknowledged.
- UI refinement: local paper/action.hover surfaces replace the global blue background.default on the acceptance/loading/error/legal pages. Shared AppCard/Button/Dialog/Checkbox, per-policy icons, selected borders, 0/3 counter, locale/theme preferences, safe-area spacing and mobile document dialogs. The global theme remains unchanged.
- Validation: frontend TypeScript and targeted ESLint; 3 policy gate/BFF unit regressions and 3 auth refresh regressions; Identity build, 5 policy unit tests and targeted ESLint. Full frontend lint has 0 errors and 5 unrelated unused-symbol warnings. Core tests use JDK interface stubs instead of Mockito agent attachment. Browser/smoke and live database verification are not performed.

### Compact policy acknowledgement screen (2026-10-15)

- Replaced tall policy cards with three compact checkbox rows and a separate 44px Read button per row. Checkbox labels retain explicit agreement/acknowledgement and the exact policy name; no preselection, bulk acceptance or scroll-to-end requirement was added. Icons hide on small viewports to preserve text width.
- Removed repeated card titles/summaries and the extra welcome row from the acknowledgement screen. The complete documents and summaries remain in the translations; full document text is unchanged and opens in AppDialog.
- Reduced page/panel gaps and padding, centered the natural-height panel, shortened supporting VI/EN copy and placed actions on one row from sm. Keyboard order matches visual order. Mobile actions stack, content wraps, and short/zoomed viewports can still scroll naturally. No fixed height, hidden overflow or clipped content is used to claim a universal no-scroll layout.
- This is a presentation-only change. API payload, database columns, first-acceptance idempotency, version, backend enforcement and public document routes remain unchanged. Desktop layout is intended to fit common laptop viewports; actual device/browser visual acceptance remains manual (smoke tests skipped).

### Mandatory policy popup supersedes standalone screen (2026-10-15)

- Renamed PolicyAcceptanceView to PolicyAcceptanceDialog. The gate now opens a single AppDialog over a neutral branded shell after login or direct protected navigation. It does not redirect to a separate consent page and still defers TripProvider/protected children until acceptance is saved.
- Three compact acknowledgement rows remain unchecked initially. The dialog footer contains Continue and Decline/sign out, outside the scrollable document body. Opening a document replaces the body/title of the same popup; Back to acknowledgement restores the choices. There are no stacked dialogs and no scroll-to-end requirement.
- AppDialog has an opt-in hideCloseButton prop (default false). With closeDisabled it supplies no dismissal callback, so neither Escape nor backdrop clicks can close it (compatible with the installed MUI 9 API). In acknowledgement mode there is no X, Escape or backdrop dismissal. While reading a document, X/Escape/backdrop return to acknowledgement, without dismissing the mandatory popup. Existing closable dialog behavior remains available.
- The popup remains a bounded dialog on mobile rather than becoming a full-page route. On short/zoomed viewports only the dialog content scrolls as needed; footer actions remain in DialogActions. Browser/device no-scroll verification is manual, not claimed by unit tests.
- The decorative background header contains AppBrand only. Language follows the existing account/browser locale; underlying controls are not presented as actionable through a modal backdrop.
- Backend endpoints, migration, version and first-acceptance storage are unchanged. This supersedes the page-centered presentation described above. Frontend regressions cover pending/accepted/error gates, AI/maps access and mandatory versus ordinary dialog dismissal.

Mandatory policy popup validation: TypeScript, targeted ESLint and all 4 policy regressions pass, including mandatory/ordinary modal dismissal and protected-content gating. Backend behavior is unchanged. No live browser/device visual check or smoke test was performed.

### Delete trip request validation fix (2026-10-15)

- Core PUT `/trip/delete/{id}` no longer declares `@Valid @RequestBody UpdateTripRequest`. Existing frontend/BFF sends `{}` for deletion, so the old controller incorrectly rejected name, destination, startDate and endDate before reaching TripService.
- Delete accepts the trip path ID and @CurrentUser only, and returns ApiResponse<Void> with data=null. Existing soft-delete, owner/membership checks and public share invalidation are unchanged. Frontend/BFF URLs and HTTP method remain compatible; update still validates UpdateTripRequest.
- Three MockMvc regressions verify bodyless delete, existing empty-JSON delete, and rejection of an empty update request. A clean Maven test run passes all 10 current tests. An initial incremental run picked up a broken IDE-generated TripController constructor reporting Flexible Constructor Bodies; `mvn clean test -q` regenerated valid bytecode and passed. No live trip was deleted and no smoke test was run.

### PWA audit and shared UI refinements (2026-10-16)

- Initial PWA audit found no manifest or service worker. This initial status is superseded by the installation milestone below. `docs/pwa-guide.vi.md` tracks the implemented install flow and the proposed offline work separately.
- The user explicitly requested using `.agents/skills/design-taste-frontend/SKILL.md` to review/fix UI, not editing the skill. Its landing-page image/motion quotas do not fit authenticated application screens; preserve the established MUI system and report the limits of the review.
- AppButton uses the user's original primary gradient (restored after their review) and MUI's native loading support to retain the label/layout; ordinary buttons no longer expose toggle semantics by default. Focus is visible. Dark primary.contrastText is #0F172A against #60A5FA; selected button backgrounds use primary.main, including disabled-state overrides.
- AppDialog uses a div title wrapper around its h2, gap-based wrapping actions and long-text wrapping. AppPageHeader uses Stack useFlexGap for wrapping rows. Bottom navigation has larger wrapping labels and a 72px bar plus safe-area padding.
- Login/register brand panels have smaller mobile minimum heights and responsive typography. Existing copy, auth logic and policy dismissal rules remain intact.
- ESLint excludes installed `.agents/skills/**` tooling from application rules. TypeScript and production build pass; full ESLint has 0 errors and 6 pre-existing unused-symbol warnings. Build required network access for Google Fonts and still reports the existing middleware-to-proxy deprecation.
- Login was visually inspected before/after at 390, 768 and 1440px: no horizontal overflow or captured console errors; mobile headline wrapping improved. Shared authenticated screens, dark-mode rendering, loading transitions and real-device acceptance remain manual checks. No smoke test was run.

### PWA installation milestone (2026-10-16)

- User added manifest.ts and the exact /manifest.webmanifest middleware exemption. Preserve those changes. Added 192px and 512px PNG icons exported from src/app/icon.svg using existing Sharp, retaining the logo/gradient. No dependency added.
- Root AppInstallListener captures beforeinstallprompt/appinstalled and display-mode changes independently of account-menu mounting. Shared install-store uses stable snapshots via useSyncExternalStore in AppInstallButton. SSR snapshot hides install UI until capability is known.
- AppPreferences shows an icon-only download/install button alongside VNI/ENG and light/dark controls, with translated tooltip and aria-label, covering login/register and the compact account menu. Native prompt runs only on click and consumes each event once; concurrent clicks are guarded, rejection has a localized toast, and dismissal requires a fresh browser event. iOS/iPad desktop-mode detection opens localized manual instructions in AppDialog.
- Hide install action when no supported prompt exists (except iOS instructions), in insecure contexts, in standalone/fullscreen, or after appinstalled in the current session. This is not universal detection of every prior installation from a separate browser session. No offline worker/cache or push implemented.
- Validation: TypeScript and production build pass; all 6 installation lifecycle regressions pass; full ESLint has 0 errors and 6 existing warnings. PNG dimensions/format and 9 PWA VI/EN translation keys checked. Actual OS installation/device/browser acceptance remains manual. Skip smoke tests.

### Login banner redesign (2026-10-16)

- Login.tsx now composes a separate LoginBrandPanel with the existing AppBrand, a local decorative login-journey.svg bay/sailboat illustration, a theme-based gradient overlay and localized copy. The existing register illustration remains a separate asset.
- The banner uses Flexbox and responsive typography. Mobile shows brand/headline; desktop also shows supporting copy and itinerary/expense highlights. Banner corner radius is restrained to 12px following user feedback; avoid large rounded corners on this panel.
- All 7 login.banner keys match in VI/EN. Existing authentication, preferences and PWA controls continue through the existing components. Preserve the user's primary button gradient.
- TypeScript and targeted ESLint pass. SVG successfully rasterized and visually inspected; full browser layout/device acceptance remains manual. No smoke test was run.

### Mobile PWA icon and default name fix (2026-10-16)

- The old Apple PNG had transparent rounded corners; ordinary manifest icons had white corners and no dedicated maskable alternative. Generate installation assets from src/app/icon.svg with scripts/generate-pwa-icons.mjs: keep brand gradient/airplane, remove the source rounded background for full-bleed opaque PNGs, and use a slightly smaller mark for a dedicated 512px maskable icon.
- Manifest keeps any-purpose 192/512 icons and adds the separate maskable 512 icon. Icon URLs use ?v=2. Apple icon remains src/app/apple-icon.png at 180px, linked automatically by Next.js rather than a duplicate manual metadata.icons.apple entry.
- metadata.appleWebApp.title explicitly suggests Trip Plan; manifest name/short_name already do so. There is no web API to prevent users editing a home-screen label. The OS/launcher still controls the final outer icon shape.
- PNG pixel checks verify dimensions, opacity, absence of black pixels, and the entire white maskable mark inside the 40%-radius safe circle. A circular-mask preview is inspected. Real-device rendering/reinstallation remains manual; skip smoke test.

### Customer travel UI/UX refresh (2026-10-22)

- Profile full-name editing: Identity PATCH `/api/users/me/profile` accepts only a trimmed, nonblank name of at most 100 characters and derives ownership from the authenticated JWT subject. The BFF `/api/users/me/profile` forwards the request using the HttpOnly access cookie; `useProfileMutation` publishes the safe returned profile through UserContext. The form saves changed names before any selected avatar, updates context after each successful request, retains unsaved avatar choices on failure, and uses the general profile success toast. Email remains disabled. Avatar uploader hints are hidden only in this form via `showHint={false}`; image validation errors remain visible, and the old avatar-only notice is no longer rendered. This requires deploying the Identity endpoint alongside the frontend. Nine DTO/service regression tests, the Identity build and frontend TypeScript/targeted lint pass; smoke tests are skipped.

- Applied the installed `.agents/skills/ui-ux` direction to the existing MUI system without adding a second component library or changing business/API behavior. The approved direction is a calmer, customer-facing travel companion rather than an admin dashboard or AI marketing surface.
- Shared cards are now flat, bordered surfaces without page-level elevation; primary and danger cards use restrained semantic tints. Secondary buttons use a neutral outline while the established primary-button gradient remains unchanged. Global inputs, buttons, page headers, page spacing, chips, table headings, navigation states and scrollbars use a lighter common rhythm.
- Overview now follows the approved travel reference with a 72px desktop top bar, compact brand lockup, larger trip switcher, full-width cover hero, themed readability overlay, destination/dates, member access and a translucent budget summary strip. Desktop hero and summary proportions track the supplied reference; mobile stacks the same information without horizontal overflow. It keeps the familiar category and recent-expense cards below instead of using the awkward side-image composition. The former multi-color gradient/donut treatment was removed. Trip cards and plan-day tabs no longer lift or cast page shadows on hover.
- At `md` and wider, Overview is a three-frame viewport layout: the compact hero gets 45% of the content height and the two five-row cards share the remaining 55%. The route container itself does not scroll; standard five-row data remains fully visible, while only an individual list body may scroll for unexpected extra/long data. Below `md`, natural page scrolling remains enabled so stacked cards are not compressed or clipped on phones.
- Keep the 72px top navigation for the approved reference proportions. The five Recent rows use compact 6px vertical padding (4px on short viewports), saving about 40px versus shrinking the shared navigation by only 8px; 46px category icons remain the row-height anchor on normal desktop.
- Follow-up against the supplied current-state screenshot keeps the same three-frame composition and theme. Five category rows use a 14px gap so they fit without triggering the fallback inner scrollbar; list bodies reserve a stable scrollbar gutter for unexpected overflow, and the percentage column has a fixed non-wrapping width so a scrollbar cannot cover its values.
- The compact header account popover follows the supplied row-based account-menu reference at application scale: a 48px identity summary, divider-separated profile/language/appearance groups and a persistent semantic danger logout action. The 320px popover keeps 44px touch targets; locale remains accessible Vietnam/UK flag controls, appearance exposes light/dark/system choices, and PWA installation appears as a matching row only when supported. Account, locale, theme, installation and logout request flows remain unchanged.
- Mobile bottom-navigation icons explicitly inherit their action color and use `primary.main` when selected, including the More destination. Labels keep the existing selected state; navigation routes and responsive breakpoint behavior are unchanged.
- Mobile bottom navigation shows every destination directly when the configured list has at most five items. With six or more destinations, it shows the first four plus More so the bar never exceeds five actions; the More action and dialog are not mounted when there are no overflow destinations.
- Plan keeps Add activity as the main action; print, history and share are grouped under the existing action menu. Checklist and AI suggestions remain directly reachable. AI Planner now uses the shared page header and one working form plus a compact guidance panel; promotional capability cards and the decorative multi-color hero were removed.
- VI/EN customer copy uses sentence case and frames AI as an editable itinerary draft. The brand subtitle is now travel-oriented instead of an AI badge. Existing light/dark palettes, permissions, dialogs, hooks and request flow remain intact.
- Validation: regenerated Next route types, TypeScript passes, full ESLint has 0 errors and 7 pre-existing unused-symbol warnings, and production build passes. The build still reports Next.js's existing middleware-to-proxy deprecation. Smoke/browser tests were skipped per project instruction.

### Journey-first travel interface (2026-10-26)

- User authorized implementation of the Tripsy + Stippl direction, using the supplied screenshots as design references. This supersedes the October 22 fixed-height Overview composition: Overview now scrolls naturally and prioritizes the trip and itinerary, followed by a compact budget and recent expenses.
- Existing `ActiveTripBanner` is shared between Overview and Plan. It now presents the real uploaded cover, trip name, destination, dates, member access/avatars and description. A theme gradient is the no-cover fallback; no stock photos, fabricated trips, expenses, members or itinerary activities were introduced. Overview additionally links to `/plan`.
- `TripItineraryPreview` reuses `useTripPlan` with `includeActivities: false`, `useDayActivities`, `PlanDayTabs`, `ActivityTimelineCard` and `PlanEmptyState`. It previews at most three activities for the selected day, with access to the full itinerary. `TripBudgetCard` reuses the existing expense summary endpoint and shared progress/button/card components; detailed category reporting remains in Expenses.
- Plan keeps its existing activity/checklist/share/history/print dialogs, handlers, pagination and permission checks. It adds the shared trip cover, compact day selectors, a timeline and map beside each other at `lg`, and an Itinerary/Map switch below `lg`. PlanHeader now composes AppPageHeader with an h2 under the trip's h1.
- `PlanMapPanel` lists located activities from the currently loaded day pages. Selecting one displays its address in the reusable base `AppLocationMap`; the map includes an external Google Maps link. It is a selected-place map, not a multi-stop route renderer. Load more remains available in map view when day pagination has more results. Activities without locations remain visible in the timeline, and the trip destination is the map fallback.
- Map rendering uses a lazy public Google Maps iframe and depends on network/provider availability. There are no new API credentials or dependencies. Shared `base/utils/maps.ts` encodes addresses with URLSearchParams; AppButton's type now permits anchor `target`/`rel` attributes for the external link.
- Navigation order is now Home, Itinerary, Trips, Expenses, Split costs, AI assistant, derived from one ordered config for desktop and mobile. Existing maximum-five mobile navigation and More behavior remain. Existing brand palette, primary-button gradient, keyboard focus styling and light/dark theme tokens are retained.
- New components follow one component per file, const-arrow/default-export conventions, Flexbox with parent-owned gaps/padding, shared wrappers, theme colors and VI/EN localization. Keyed trip previews/budget/member/recent-expense views and stale-plan guards prevent prior-trip content from appearing during selection changes; itinerary and budget errors have retry actions.
- Validation: TypeScript passes; full ESLint has 0 errors and the same 7 existing unused-symbol warnings; production build passes after allowing Google Fonts downloads outside the network-restricted sandbox. Map URL encoding/locale fallback and new VI/EN keys were checked. The existing Next middleware-to-proxy warning remains. Smoke/browser tests were skipped per project instructions, so visual/device and live embedded-map verification remain manual.

### Mobile action proposal, color regression and layout audit (2026-10-26)

- Treat design feedback as proposals to assess, not final product decisions. A scoped implementation does not authorize a global visual rollout. The review/recommendation matrix is in `MOBILE_UI_REVIEW.md`.
- Root cause of dark text on gradient link buttons: globals.css had an unlayered `a { color: inherit }` that outranked MUI's layered styles (`enableCssLayer: true`). Remove the duplicate global reset; MuiCssBaseline already owns link defaults. Keep enabled primary normal/hover/active foreground explicit and theme-derived. Do not add unlayered global link/button colors over the component system.
- AppButton exposes opt-in `mobileIconLabel`: below sm, the startIcon becomes a 56px circle with the label below. It retains the existing handlers, focus, loading/disabled behavior and primary gradient. Only PlanHeader's quick-action group currently opts in. Forms, financial confirmation/delete, navigation and filters are not automatically converted.
- Shared page header now wraps its title/action groups and long badge/subtitle content. Page containers permit flex shrinking. Split-allocation member rows stack on mobile; long amounts can wrap. Suggested settlement amounts/actions may wrap. Trip pagination reduces siblings and removes first/last shortcuts on mobile while increasing tap height. AI columns allow shrinking, and undefined primary.50/error.50 backgrounds use existing theme tokens/tints.
- Regression command: `node scripts/check-button-styles.mjs` renders the real shared button/theme without starting the app or backend. It checks the CSS layer regression, primary link foreground through normal/hover/active with both theme definitions, and mobile circular-icon/visible-label styles. Smoke/browser tests remain skipped; the audit is source/SSR-style review, not full live/device visual validation.

### Header/button wrapping and duplicate-action regression (2026-10-26)

- The user's actual mobile screenshots exposed failures missed by the previous source-only pass: a table title/count and add button squeezing each other, View all dropping below the journey description, and metadata labels separated from their values. Audit scanned all 163 TSX files and 127 AppButton uses; remaining intentional fixed rows in horizontally scrollable tables are not treated as page overflow.
- Standard AppButton labels use nowrap and do not shrink; wrap whole action groups instead. `wrapLabel` is explicit for exceptional long labels, while mobileIconLabel continues to allow multi-line labels beneath its circle. Form/footer groups now use Flexbox wrapping/gaps; confirm/camera paired fullWidth actions stack on phones. DialogActions no longer forces buttons to shrink their labels.
- Reuse AppSectionHeader for card/table headers: title/action row independent of subtitle, optional count badge, optional stacked mobile actions. ExpenseTable and TripItineraryPreview use it. Expense page metadata puts each label/value in the same inline text block.
- Overview now has exactly one contextual itinerary link, in TripItineraryPreview, labeled Mở lịch trình in VI. ActiveTripBanner no longer offers the duplicate CTA, and preview empty state does not add a second link. Expense page owns Add expense in the page header; ExpenseTable callback is optional for independent consumers. Plan's empty state does not duplicate its header's Add activity.
- AppPagination centralizes responsive pagination for trip grids and shared tables. Card footers/member controls allow wrapping instead of compressing names or button labels.
- `node scripts/check-button-styles.mjs`: 4 regression checks pass, including one itinerary link for banner + preview in loading/empty/populated states. `node scripts/check-responsive-layout.mjs [outputDir]`: Chrome headless component fixtures pass 28 combinations (7 widths 320–1440 × VI/EN × light/dark); screenshots reviewed. This is focused component layout validation, not app smoke/E2E or authenticated-page coverage. It uses isolated fixtures without backend calls/mutations, respects Skip smoke test, and does not claim every live page/device has been visually validated.
- TypeScript and production build pass; full ESLint has 0 errors and the same 7 prior warnings. Updated recommendations/scope and limitations are in MOBILE_UI_REVIEW.md. Keep treating design ideas as proposals; fixing these concrete layout/duplication defects does not approve a global round-button rollout.

### Stacked member avatars and member-dialog layout (2026-10-26)

- User explicitly approved implementing the stacked-avatar proposal and fixing the member dialog shown in their screenshot. New shared AppAvatarStack composes MUI AvatarGroup + ButtonBase, with 8px overlap owned by MUI: 3 visible avatars below sm, 4 at sm+, plus the exact remaining count. Children are explicitly sliced before passing total so MUI's max/total special case cannot accidentally show a fourth mobile face. Real avatar URLs and shared getUserInitials fallback; no sample data in production.
- ActiveTripBanner replaces its standalone member button and second avatar strip with one accessible stack action. It shows active members only, guards loading/error/stale responses and still opens the existing TripContext member dialog. Disabling the banner query while that dialog is open makes the query refresh on close, updating changed membership without introducing new API behavior.
- TripMemberRow now keeps avatar left, name/email and RoleBadge in a single column, and the existing action menu at right. Invitation accept/reject controls occupy their own wrapping row. Permission conditions for owner/vice/member/self/target owner are unchanged. Menu accessible labels identify the target member.
- TripMembersDialog places its description in full-width content instead of squeezing it into the icon/title/close row. Count/invite toolbar can wrap. Loading/stale hides old rows, errors expose a retry action; TripMemberList relies on DialogContent scrolling rather than a nested 420px scroller. Existing membership mutations and dialogs remain.
- New VI/EN labels cover stack accessibility, per-member menu and loading errors. Title uses Vietnamese sentence case. The shared component's overlap uses MUI AvatarGroup rather than manually adding negative margins or positioned layout.
- Validation: 6 CSS/component regression tests pass (including exact surplus counts and member-action permissions); 28 Chrome component-layout combinations pass, including missing avatars, multiple member counts, long names/emails and invitations. Light/dark screenshots at 375px reviewed. TypeScript/build pass; lint has 0 errors and the same 7 existing warnings. No authenticated end-to-end/smoke flow was run.

### Itinerary list rows, highlights and time ranges (2026-10-26)

- Implemented the user's scoped itinerary redesign proposal with shared AppTimelineRow and AppCategoryIcon: category circle on the left, readable activity title, time metadata, secondary location/category/note details, and thin connectors/dividers in a shared card. DayTimelineList, overview preview and the public read-only itinerary reuse the same activity renderer; PlanMapPanel uses its compact selectable variant and preserves selected-location and pagination behavior.
- Important information uses a clear hierarchy: bold titles, scheduled times and actual amounts; theme-based status backgrounds with dark-mode foregrounds; selected map stops receive a primary outline. Completed titles remain readable with a completion indicator. Notes and estimated amounts stay secondary. Existing edit/delete/status/expense-conversion callbacks, read-only behavior and delete authorization remain intact.
- User requested HH:mm - HH:mm rather than wording between times. Shared formatTimeRange in base/utils/date.ts removes seconds and joins available times; one start time remains HH:mm, records without either time omit the time metadata entirely (per the latest user preference), and end-only records retain an explicit end-time label. The whole time group may wrap below the title when space is limited.
- ActivityDistanceConnector uses the same icon gutter, a wrapping directions link, and existing route data/source information. It does not invent missing distances or durations. New interface copy has VI/EN translations; no code comments were added.
- Validation: TypeScript and scoped ESLint pass; full ESLint has 0 errors and the same 7 existing warnings. Temporary tests outside the repository verify time ranges, action availability/callbacks and 28 Chrome component-layout combinations (320–1440px, VI/EN, light/dark) with project fonts; mobile screenshots reviewed. These are isolated component fixtures with a map placeholder, not authenticated-page, live-map interaction, smoke or E2E coverage. Production build checked separately. Existing user edits to this document and .gitignore were preserved.

### Itinerary route-link hover correction (2026-10-26)

- Corrected ActivityDistanceConnector's zero-padding link combined with MUI start/end icon negative margins. Icons now participate directly in the Flexbox with gap and internal horizontal padding, so the hover background contains the icons and label. Hover/active use theme action backgrounds; keyboard focus stays inset to avoid clipping. Directions URL, route data and global button styling remain unchanged.
- Verified 28 isolated Chrome component combinations with actual pointer hover (320–1440px, VI/EN, light/dark): icons stay within the padded link, hover does not move or resize it, and content does not overflow. Reviewed light/dark hover crops. TypeScript, scoped ESLint and diff whitespace checks pass; no smoke tests or authenticated backend flows run.

### Consistent itinerary status typography (2026-10-26)

- Both the itinerary and map already reuse ActivityTimelineCard, but its status Box inherited Arial and a normal line height inside ButtonBase, versus Comfortaa and 18px in the non-interactive itinerary. Replaced that shared status wrapper with Typography and explicit line height/letter spacing to preserve the itinerary's appearance everywhere. Status colors, size, weight, padding and icons remain shared and unchanged.
- Browser computed-style checks now confirm identical status font family, size, weight, line height, letter spacing, padding and icon size in itinerary, preview and interactive map fixtures across 28 width/locale/color combinations. TypeScript, scoped ESLint and diff whitespace checks pass. No smoke test run.

### One application font for text and numbers (2026-10-26)

- Latest user preference supersedes the earlier decision to retain a separate financial monospace font: use Comfortaa for application text, numbers, money, dates, time ranges and percentages. RootLayout now loads only Comfortaa; DM Mono was removed.
- globals.css defines one font chain through --font-sans, with --font-body, --font-display and compatibility aliases (including --font-mono) resolving to it. Existing financial components automatically use Comfortaa without scattered overrides. Native controls/code-like elements and MuiButtonBase use the same font to prevent Arial/browser-default fallbacks. Old starter stylesheet references to unloaded Geist variables now use --font-body. Keep intentional size/weight hierarchy and existing numeric formatting.
- Validation: TypeScript and production build pass; full ESLint has 0 errors and the same 7 existing warnings. No DM Mono/Geist loading references remain in src or generated CSS. Isolated Chrome fixtures compare computed font families for an actual TripSummaryMetric, numeric font aliases, ButtonBase, native controls and code-like elements across 28 width/locale/color combinations; they match the body Comfortaa font. Existing itinerary layout/hover/status checks still pass. This does not claim visual coverage of every authenticated page; no smoke tests run.

### Mobile dock and restrained monetary emphasis (2026-10-26)

- Current user preference: monetary highlights should be subtle and use color, without increasing existing font sizes or adding colored amount backgrounds. Mobile navigation should feel detached through spacing and a rounded surface, without a surrounding border or shadow.
- AppBottomNavigation now has a centered rounded surface (maximum 560px), safe-area-aware side/bottom gaps and a soft active-item tint. It remains in AppShell's Flexbox flow below the scrolling main content, preserving routes, active-state accessibility and the existing desktop breakpoint. No fixed/absolute positioning, shadow or outer border was introduced in the final version.
- New shared AppMetricValue standardizes monetary emphasis with Comfortaa, theme-based primary/success/error foregrounds, numeric styling and wrapping. Applied to budget totals/spending/remainder, personal balance/settlement totals, and itinerary overall/day estimates. Existing font sizes and financial calculations are preserved; important amounts can wrap rather than be replaced by an ellipsis. Balance status labels retain their existing meaning. User edits to .gitignore and prior AGENTS.md progress were preserved.
- Validation: TypeScript and production build pass; full ESLint has 0 errors and the same 7 existing warnings. Temporary Chrome fixtures pass 28 width/locale/color combinations (320–1440px, VI/EN, light/dark), including zero budgets, over-budget values, long amounts and all personal balance statuses. Checks cover dock spacing/no shadow, active route, 44px minimum action targets, absence of content overlap/overflow, shared fonts and transparent monetary backgrounds. Mobile light/dark screenshots reviewed. Isolated fixtures use local data and a budget-hook stub; no live authenticated flow, smoke test or physical-device safe-area validation was run.

### Desktop selection and mobile footer surface correction (2026-10-26)

- AppNavigationLink's hover rule previously replaced the active foreground/background, making a clicked desktop item appear selected only after the pointer left it. Hover now preserves the active colors; inactive hover and keyboard focus remain distinct. The route still determines the active item.
- The apparent strip above the mobile dock was caused by translucent action.hover backgrounds stacking in main/AppPageContainer while the footer had only one layer. AppShell now defines an opaque theme-derived --app-page-surface only below the existing desktop navigation breakpoint; main, AppPageContainer and the dock surround reuse it. At desktop widths the variable is absent and the existing action.hover backgrounds remain. No shadow or border was added to hide the strip.
- Validation: TypeScript and scoped ESLint pass. Isolated Chrome tests render the actual AppShell and AppPageContainer with local provider/host stubs across 28 width/locale/color combinations, including 1439/1440/1920px. Mobile main/page/footer computed colors match; the custom surface is absent on desktop. Real pointer hover/click checks confirm the active desktop link retains its colors before the pointer leaves. Layout, route accessibility and monetary emphasis checks pass. Light/dark mobile screenshots reviewed; no authenticated navigation or smoke test run.

### True floating mobile navigation following the supplied reference (2026-10-26)

- The user's latest clarification and Facebook screenshot request a true overlay: page content continues behind the gaps surrounding the navigation pill. This supersedes the earlier normal-flow footer/dock approach. Mobile AppBottomNavigation uses a fixed transparent wrapper with pointer-events:none and an interactive pill with pointer-events:auto, so there is no full-width opaque footer or interception of scrolling/clicks in the surrounding gaps. The pill retains no shadow/outer border. No relative/absolute positioning, Grid or child margins were added.
- AppShell's mobile-only CSS variables share the navigation height and safe-area-aware bottom clearance. Main extends to the viewport bottom; AppPageContainer adds that clearance to its existing bottom padding, and main has matching scroll padding. The last card/row can therefore scroll above the pill instead of being permanently hidden. Desktop has no overlay/clearance variables; the existing menu selection fix remains.
- Validation: TypeScript, scoped ESLint and whitespace checks pass. Temporary browser fixtures render the actual shell, page container, navigation and RecentExpenseList with five local expense rows. All 28 width/locale/color combinations pass, including desktop breakpoint boundaries; checks confirm transparent gap hit-testing and wheel scrolling, reachable/clickable final row, keyboard focus visibility, and desktop active-hover-click behavior. Light/dark final-row screenshots reviewed. API/providers/topbar hosts are locally stubbed; no authenticated navigation, smoke test or physical-device safe-area check was run.

### Responsive itinerary day selector (2026-10-26)

- PlanDayTabs no longer forces every button to be at least 112px wide. Up to three days share the available width evenly, capped at the prior desktop size; longer itineraries use compact container-based widths and horizontal scrolling with proximity snapping. Reduced internal horizontal padding and allowed long labels/counts to wrap, preserving existing font sizes, dates, selected-day callbacks and pressed-state accessibility. Selected colors remain visible during hover.
- This shared component updates the overview itinerary preview, planner and public trip view together. No other menu/layout styles changed in this task.
- Validation: TypeScript, scoped ESLint and whitespace checks pass. Temporary Chrome component fixtures pass 28 width/locale/color combinations with 1/2/3/4/30 days, missing dates, large day/activity counts and keyboard focus on the last day. Up to three buttons remain fully visible with equal widths; long itineraries scroll to the final button. Light/dark mobile screenshots reviewed. No smoke test or live authenticated flow was run.

### Category spending long-text layout fix (2026-10-27)

- CategorySpendingList allows headings, status badges, category names and monetary footers to wrap within the card. Shrinkable flex children and zero-minimum existing grid tracks prevent long content from widening the page; header icons retain their size. Data and budget calculations are unchanged.
- Validation: TypeScript and scoped ESLint pass with the existing unused TuneRoundedIcon warning; whitespace check passes. No smoke test or browser visual verification was run.

### Responsive category over-budget alert (2026-10-27)

- CategorySpendingList stacks the alert content and full-width budget action on mobile. At sm and above the action sits beside the content, wrapping below when the content cannot retain 240px. The warning icon aligns with the first text line. Existing budget callback and calculations are preserved.
- Validation: scoped ESLint and TypeScript checks pass (existing unused TuneRoundedIcon warning); whitespace check passes. No smoke test or browser visual verification performed.

### Mandatory UI review requested by user (2026-10-27)

- Before completing UI changes, review narrow mobile and desktop layouts, long text, control labels, wrapped actions, empty/loading/error states, and light/dark contrast. Use a focused browser check when available; static TypeScript/ESLint checks alone do not establish visual correctness. Report any visual checks that could not be performed. Continue to skip smoke tests.
- Public pages bypass AppShell and must provide an opaque theme surface and readable foreground. Transparent action.hover over the theme's blue body background is unsuitable for content pages.
- Template library filters use visible external labels and shared AppSelect filter controls, avoiding floating labels crossing adjacent fields on mobile. Parent flex containers own spacing and wrapping.

### Community plan templates implementation (2026-10-27)

- Added Core snapshot/metadata persistence, explicit public DTO allowlist, preview fingerprint, owner authorization, publication/update/unpublish, metadata-only searchable/paginated library, private author list and transactional copy with PostgreSQL advisory locks/idempotency receipts. Keeps rest days, shifts LocalDate values and resets execution/assignment/expense links. Source soft deletion unpublishes via migration trigger.
- Added public SSR template library/detail with BFF routes, preview/publish/copy forms, My templates and homepage discovery including empty-trip state. Quick-create AI passes the newly created trip ID to the planner; password/Google login supports a restricted template return URL. Old query results are hidden during debounce/filter changes.
- Public template layout owns an opaque theme background; filters use separate visible labels and AppSelect. Added the user's required ongoing UI review rules above. Focused Chrome review covers 48 library width/locale/theme/state combinations; mobile light/dark screenshots reviewed. No smoke test or authenticated full flow performed.
- Apply Core V4\_\_plan_templates.sql manually before starting the updated backend; it has only been applied in a disposable integration-test database. Templates currently use default artwork; independent template cover uploads, moderation and feature-specific rate limiting are not implemented. Detailed rationale, alternatives and validation instructions: docs/plan-templates.vi.md.

### Mobile information hierarchy and critical design review (2026-10-27)

- User confirmed community templates stay on Home/library, while the planner prioritizes the current trip's activities. A reference image is evaluated for hierarchy and space; it is not copied wholesale. The five mandatory reasoning requirements are recorded near the top of this document and must be read each session.
- Home/planner use the compact ActiveTripBanner, retaining title, destination, dates, status and member access while removing the introductory footer. Home mobile keeps spent/remaining-or-over-budget totals visible and offers direct planner/expense links; itinerary/recent expense details mount only when expanded. Desktop keeps full details. Template previews are short cards in a keyboard-accessible, contained horizontal list; full metadata remains in the library/detail.
- Library navigation is separate from the heading so translated/long labels do not compete for one row. Money in touched SSR-capable components receives useLocale explicitly, fixing server/browser formatting differences found during browser review.
- Validation for this refinement: TypeScript, scoped ESLint and whitespace checks pass. Focused temporary Chrome fixtures cover 64 Home/planner width-locale-theme-long-text combinations, disclosure interaction, contained carousel and absence of console/hydration errors; 48 library width-locale-theme-empty/long/error combinations pass. Mobile light/dark screenshots reviewed. Temporary routes removed. Authenticated real-data flow, physical-device safe areas and smoke tests were not run.

### Template publication dialog UI correction (2026-10-27)

- Publish/copy checkbox labels now use one feature-level option component with contained spacing, readable wrapping, keyboard focus and a minimum 44px target. Publish styles form a wrapping flex group with an explicit five-selection limit; the checklist has a real empty state. Scoped textarea padding avoids doubled padding. Kept the existing two-step review flow and primary gradient.
- Publish content does not shrink inside the scroll region. Optional AppDialog contentRef lets the form reset content scroll when entering preview/success without changing other dialogs. Busy inputs are disabled; successful publication offers an enabled Done action. Editing clears prior errors. TemplateItinerary uses explicit locale for currency.
- Validation: 64 focused publish/copy Chrome fixture combinations (320/390/768/1280px, VI/EN, light/dark, empty/long checklist) pass for bounds, checkbox limit, preview scroll reset, success and runtime errors. Eight additional API-conflict fixtures pass retry, stale-error clearing and final-checklist reachability. Mobile light/dark screenshots reviewed. TypeScript/scoped ESLint pass; temporary fixture pages removed. No smoke or authenticated live publish test.
- Existing development log also contains a duplicate React key warning and a Next DevTools releasePointerCapture exception. Neither reproduced in these form fixtures; do not claim that the screenshot's DevTools Issue badge or all application runtime problems have been resolved.

### Explicit mobile creation actions and template back link (2026-10-27)

- User approved both proposals: Home mobile (<600px, matching shared mobileIconLabel styling) displays three existing circular icon-and-label actions directly below the active-trip banner, explicitly grouped as Create a new trip. Manual uses the existing create host, AI opens the existing new-trip AI form, and templates opens the library. Larger screens retain the Quick create menu below the banner. One shared AI dialog instance handles both presentations.
- Template detail uses a left-aligned arrow plus the localized Itinerary library label with a minimum 44px touch target. Its destination is always /templates rather than history.back(), so direct links have a predictable exit. Filter restoration is not added. Detail currency uses the explicit locale for SSR consistency.
- Validation: 32 focused Home/detail browser fixture cases at 320/390/768/1280px in VI/EN and light/dark pass. Checks cover mobile circular actions below the banner, manual/AI dialogs, templates navigation, desktop menu items, back-link bounds/alignment/direct destination and no runtime errors or horizontal overflow. Mobile screenshots reviewed. Temporary route removed. No smoke test or real trip creation performed.

### Mobile budget overview and contextual icon preference (2026-10-27)

- User requested trying a merged budget overview because category-level limits already appear below. On mobile (<600px), BudgetMetricsCards now uses one MobileBudgetSummaryCard with spent amount, aggregate progress, total budget and remaining/exceeded amount. It uses the existing summary API and shared progress/metric primitives, not the paginated expense rows; category details remain below. Desktop retains three metrics.
- A positive trip budget shows the real usage percentage (including >100%) while the bar is capped at 100%. No trip budget means no percentage/progress or misleading remaining value. Mobile loading/error states use skeleton/retry rather than zero amounts. Stale data from another trip is hidden. Currency locale is explicit in metrics and category output, correcting a hydration mismatch found in English browser fixtures.
- The existing mobile budget adjustment action moves from the page header into this card to avoid duplicate controls. For an existing budget it is a 44px settings icon with localized tooltip/aria-label, visible only when the callback is authorized. Without a budget it remains an explicit Set budget text action.
- User prefers mobile icons when they communicate the action clearly in context. Apply selectively: retain text for unfamiliar/ambiguous actions and initial setup, and always give icon-only controls an accessible name and sufficient touch target. Do not automatically replace all labels with icons across the application.
- Validation: 128 Chrome fixture cases at 320/390/768/1280px, VI/EN and light/dark cover healthy/near/over/exact/unset/large/loading/error budgets, card count, overflow, progress semantics, callbacks and runtime errors; all pass after the locale correction. Additional 32 mobile cases verify the settings icon's 44px target, accessible name, action callback, text setup fallback and read-only visibility. Screenshots reviewed, temporary pages removed. TypeScript/scoped ESLint pass; CategorySpendingList retains its existing unused TuneRoundedIcon warning. No smoke test or real budget mutation performed.
- Visual review also identified that small exceeded-budget text needs a lighter error token in dark mode; the new mobile card now applies error.light for those labels while retaining error.main on the progress indicator. This is scoped to the new overview card, not a theme-wide redesign.

### My templates visual hierarchy (2026-10-27)

- MyTemplates now uses the shared page header: one primary Publish template CTA and one page-level explanation of updating from the source trip. Repeated per-card instructional paragraphs were removed.
- New feature-level MyTemplateCard presents a wrapping title, compact published/unpublished status chip, destination and day/activity/use counts. Edit is the single visible secondary action (Republish for withdrawn templates); a 44px, accessible ellipsis menu holds View and Unpublish for published templates. Existing source-trip editing and mutation endpoints are preserved. This intentionally keeps the edit label instead of blindly turning all actions into icons; the tradeoff is an extra tap for secondary actions.
- Query failures and unpublish failures use separate localized messages. Loading uses card skeletons. Validation: 96 temporary Chrome fixtures at 320/390/768/1280px, VI/EN and light/dark cover published, withdrawn, long text, empty, loading and error states. Checks pass overflow, one visible card action, menu target, mocked unpublish-to-withdrawn transition, correct source edit link and retry. Mobile light/dark/long-name screenshots reviewed; temporary route removed. No smoke test or real unpublish performed.
- Final visual refinement: preview title/destination are limited to two lines to keep long-name lists scannable; full text remains in the accessible DOM/title and source/detail screens. Published status uses a lighter success token in dark mode. Sixteen additional long-name browser cases pass after these refinements; final light/dark screenshots reviewed.

### Plan-template request hook boundary correction (2026-10-27)

- Reviewed Shared hooks/Axios/debounce/component organization rules after the user flagged inline query configuration. Fixed four plan-template components: TemplateLibrary, MyTemplates, PublishTemplateDialog and CopyTemplateDialog now call feature hooks; request endpoints/parameters/keys and copy retry attempts live in hooks/constants. Base request hooks and SSR fetch modules are unchanged. Search uses the shared default 300ms debounce, replacing the unjustified 350ms override.
- Added scoped ESLint no-restricted-imports rules for plan-template components to prevent direct transport/generic-request-hook imports from recurring. This is not a claim that every legacy feature is compliant.
- Wider read-only search found existing inline requests in PlanOverview, TripMembersDialog and PolicyAcceptanceDialog. Their separate workflows are recorded in docs/frontend-hook-audit.vi.md; they were not silently refactored alongside this feature.
- Added tests/plan-template-hooks.test.mjs: nine regression tests pass for debounce/stale/SSR fallback/page mapping, copy retry identity and payload, definite errors, BFF POST contracts and ESLint enforcement. Tests isolate base transport/query behavior; they do not claim to simulate React scheduling or prove server concurrency. No smoke test.
- Browser regression: eight real-library fixture cases across VI/EN, light/dark and 390/1280px pass rapid-input debounce, hiding prior results, single settled request, out-of-order Slow/Fast responses, immediate numeric filter, error completion and recovery. APIs are intercepted; no authenticated writes or smoke test. TypeScript and scoped ESLint pass. Review report: docs/frontend-hook-audit.vi.md.

### Core readability review (2026-10-27)

- Backend-specific instructions now live in `../trip-budget/tripbudget-core/AGENTS.md`; read them when working on Core. They retain the user's five reasoning requirements and skip-smoke preference, and define SQL/repository, typed projection, transaction and behavior-preservation rules.
- Plan-template SQL moved into repositories with named parameters and typed metadata mapping. Services split by query/publication/copy, with focused snapshot, fingerprint, access and validation helpers. Expense aggregates use projections; split/settlement calculations and AI HTTP have dedicated helpers/clients. Several long repository queries were expanded for readability; existing query approaches are retained where suitable.
- Final clean Maven run passes 28 tests including 11 disposable-PostgreSQL integration tests, with zero skips. No smoke test or live AI/authentication end-to-end test. Reading guide, tradeoffs and remaining observations: `../trip-budget/tripbudget-core/docs/core-readability-review.vi.md`. This is a readability/behavior-preservation review, not a complete security audit of every API.

### Quy tắc tham khảo cấu trúc trước khi triển khai (2026-10-29)

- Trước khi thêm tính năng, đọc phần tương tự đang có và làm theo cấu trúc của dự án; không tự chọn cách triển khai khác khi chưa có lý do rõ ràng. Backend thêm dữ liệu nghiệp vụ phải có Entity và JPA Repository, ưu tiên derived query/JPQL thay vì tự thêm JDBC/SQL trực tiếp.

### Trạng thái danh sách trống dùng chung (2026-10-29)

- Dùng `AppEmptyState` từ `@/base/components/ui` cho danh sách không có dữ liệu, truyền title/icon/action phù hợp; mặc định không thêm description theo yêu cầu người dùng. Không dùng Alert thông tin hoặc viết lại bố cục empty state riêng cho từng danh sách. Loading và lỗi tiếp tục dùng trạng thái riêng; AppTable đã tích hợp AppEmptyState và giữ action xóa bộ lọc.

### Bảo toàn desktop khi chỉnh responsive (2026-10-29)

- Mọi thay đổi UI phải xem cả mobile và desktop; không tối ưu mobile bằng cách làm lệch hàng nút, tiêu đề hoặc bố cục desktop.
- Header Lịch trình: Dùng mẫu nằm cạnh tiêu đề trên mobile và trong nhóm thao tác trên desktop; mỗi breakpoint chỉ hiển thị một nút. Kiểm tra trạng thái có/không dữ liệu và không tràn ngang.

### Thông báo sau khi hoàn tất (2026-10-29)

- Sau thao tác thành công, đóng form/popup và báo bằng `AppToast`; không thay nội dung popup thành màn thành công với nút Xong/Đóng. Các bước xem trước/xác nhận trước khi ghi dữ liệu vẫn giữ nguyên.
- Khi thông báo phải tồn tại sau khi đóng popup hoặc chuyển trang, dùng `useAppToast` từ `AppToastProvider` ở cấp ứng dụng. Áp dụng chung cho mobile và desktop.

### All dialogs on mobile (2026-10-30)

- Following the user's expanded scope, AppDialog defaults to full screen below sm (600px), with a top-left localized Exit action. mobileCloseLabel overrides its label for Cancel or another contextual action. Mobile omits the header icon/right close button; the title stays visible above scrollable content. Dynamic viewport height and safe-area padding support phone browser chrome and screen insets.
- AppConfirmDialog and OptimizeRouteDialog also use AppDialog on mobile, sharing their existing content/actions with their preserved desktop presentation. All other dialog consumers inherit the default, including creation/editing, details, camera, members, templates, legal content, install help and More navigation. Dropdown menus and table filter popovers keep their anchored presentation.
- Existing hideCloseButton and closeDisabled behavior remains enforced, including mandatory policy acceptance. Expense editing and budget updates disable closing while saving. Form validation, payloads and submit handlers remain unchanged.
- Mobile header refinement: equal 64px side regions keep the 16px title centered independently of the Exit/Cancel label. The left action keeps a 44px touch height; long titles/labels wrap. Optional descriptions occupy their own full-width row. A theme divider separates the header from the form; desktop header styles remain unchanged.
- Mobile footer actions: mark dialog dismissal buttons with data-dialog-action="cancel" and the main Save/Create/Confirm action with data-dialog-action="primary". AppDialog hides marked cancellation buttons only when its header close action is available and makes marked primary actions full width in full-screen mode. Desktop and non-full-screen layouts retain their buttons. Do not mark embedded controls such as canceling an inline invitation form, back-to-preview or camera retake as dialog dismissal actions. Keep the primary gradient, validation, loading and submit handlers unchanged.
- TypeScript, scoped ESLint and diff whitespace checks pass. No browser visual check or smoke test was performed. Review narrow mobile/desktop, long titles, loading/error/empty content, light/dark themes, scrolling, nested-dialog closing and safe areas in a browser before treating visual behavior as verified.

### Six shared categories (2026-10-30)

- Use exactly this order: Ăn uống (FOOD_BEVERAGE), Di chuyển (TRANSPORTATION), Mua sắm (SHOPPING), Chỗ ở (ACCOMMODATION), Vé (SIGHTSEEING), Khác (OTHER). TRIP_CATEGORIES drives form, budget and expense filter choices; VI/EN labels match. Retired ENTERTAINMENT is merged into OTHER as explicitly chosen by the user. Normalize older receipt/edit values rather than exposing an invalid select option.
- Core enums and AI prompts use the same six codes. Core migration V3 merges persisted expense/activity categories and active budget limits; run it before deploying the new backend. Legacy template JSON remains readable via enum aliases. The application database has not been migrated in this session. See ../trip-budget/tripbudget-core/docs/category-update.vi.md for rollout and checks.

### Bottom navigation selection (2026-10-30)

- User preference supersedes the earlier active-item tint: selected bottom navigation actions highlight only the icon with primary.main. Labels retain text.secondary; the selected action background stays transparent, including on hover. Keep the pill surface, route-derived selection, aria-current and keyboard focus outline.
- This gives a quieter selection indicator than a filled tile; desktop navigation styles are unchanged. Verify with TypeScript/scoped ESLint; visual light/dark and hover checks have not been performed in a browser. Skip smoke tests.

### Notification inbox and WebSocket (2026-10-30)

- NotificationProvider is mounted within authenticated TripProvider frames and keyed by user; notification feature hooks own HTTP orchestration. AppTopBar uses NotificationBell, AppDialog remains full-screen on mobile.
- Transport lives in base/realtime/connect-realtime.ts: same-origin /realtime, masked CSRF bootstrap via BFF, heartbeat, bounded backoff, cleanup and bounded event-ID dedupe. No JWT in JavaScript or URL. REST BFF routes retain HttpOnly token forwarding and no-store; bootstrap relays separate Set-Cookie headers.
- Core runs one instance until a cross-instance bridge exists. Apply its V5 migration manually before running; not applied to application DB in this session. Local setup uses the optional realtime-proxy Compose profile in ../trip-budget and localhost:8080.
- Feature uses a coalesced snapshot refetch, not blind badge increments. Resync on reconnect/focus/online/inbox open; hide stale page results and clear all user state by provider remount on account change.
- Implementation and setup: ../trip-budget/tripbudget-core/docs/notifications-implementation.vi.md. TypeScript, scoped ESLint and notification/auth Node regression tests are the frontend checks; no smoke test, browser visual validation or load benchmark is claimed.

### Itinerary image export (2026-11-02)

- Replace Print / Save PDF with Export itinerary images. One day produces one PNG, including rest days: a three-day itinerary must produce three images. Use the actual trip cover as the darkened background, with white text and yellow highlights; preserve the existing application layout/primary gradients.
- `/export/plan/{tripId}` uses existing protected plan/trip BFF hooks. Legacy `/print/plan/{tripId}` redirects there. Export all activities from includeActivities=true, retaining backend ordering and notes; do not use paginated activity previews as the export source.
- Native Canvas yields 1080px-wide PNGs with content-driven height; allow individual download and a ZIP containing one PNG per day. No generated imagery or uploads of exports. Keep cancellation, stale-result hiding and resource cleanup. Cover errors must be surfaced rather than silently substituting an unrelated image.
- Tests, architecture, dimensions and known CORS/device limits: docs/plan-image-export.vi.md. Skip smoke tests.


### Login, liquid glass navigation and page loading (2026-11-03)

- Login uses the existing local journey artwork above a rounded form on mobile; desktop retains two columns. AppPreferencesMenu groups language/theme/PWA installation into one accessible popover. Existing auth validation, redirect and primary gradient remain.
- AppBottomNavigation uses a translucent, blurred pill with a highlight border/shadow and an opaque fallback. Preserve selected-icon-only coloring, localized labels, keyboard focus, safe areas and the existing 1440px desktop breakpoint.
- User clarification: initial page loading is ONE shared page overlay, never one visible loader per API or data section. AppPageLoadingProvider wraps AppShell and combines mounted AppLoadingState registrations for the current route. Cleanup removes each registration on completion/error/unmount; old-route entries do not hold the current page. Keep sections mounted so queries can finish concurrently. Do not implement loading by hiding/unmounting the page children.
- AppLoadingIndicator reuses the brand plane with a dotted orbit and reduced-motion support. AppLoadingState registers page loading; AppLoadingOverlay presents the shared blurred overlay. Initial skeletons/account-check text are replaced. Button submissions, autocomplete and incremental pagination retain compact feedback using the same indicator. Determinate budget bars remain data visualizations.
- Focused Chrome QA covers Login and a temporary fixture of the real shared components at 320/390/768/1280/1440px × VI/EN × light/dark: 40 cases without horizontal overflow or runtime exceptions. Theme controls were exercised; blur and the desktop navigation breakpoint were checked. Real provider fixture: three concurrent loading states yield one overlay throughout staggered completion, then zero; reduced motion disables animation. Temporary fixture removed. No smoke test or real sign-in/backend mutation. See docs/ui-refresh-loading.vi.md.


### Floating mobile dialogs supersede full screen (2026-11-03)

- User now prefers inset floating popups for create/edit and other dialogs. AppDialog defaults mobileFullScreen to false; explicit true flags removed from create/edit trip, edit expense, budget settings, profile and template publication. This supersedes the 2026-10-30 default.
- Mobile paper has 24px corners, at least 16px safe-area-aware surrounding space, and a maximum height of 90dvh bounded by safe-area insets. Container owns padding; the paper resets MUI default margins. Content scrolls inside, header/footer remain outside the scrolling content, and the header uses the existing right close button. Footer cancel actions are visible in floating mode. Existing mandatory/close-disabled protections remain.
- Focused Chrome component fixture: 320×568, 390×844, 390×400 and 1440×900 in light/dark; all eight cases have no horizontal overflow, remain inset, scroll long content and keep footer inside. Close button works; no runtime exceptions. Short viewport is a layout simulation, not a real-device keyboard test. Temporary fixture removed; no smoke test.


### Mobile page sheets replace floating form dialogs (2026-11-03, clarified)

- User clarified the reference means a page-like bottom sheet sliding upward, not a centered floating form. This supersedes the earlier floating-dialog interpretation. AppDialog now defaults mobilePresentation to sheet below 600px: full width, bottom aligned, 24px top corners, and 48px (or larger top safe inset) of the previous page visible above. Desktop keeps its dialog layout.
- AppDialogSlide supplies the upward MUI Slide transition; reduced-motion disables duration. Content scrolls inside; header and supplied action footer remain outside that scroll area. Existing closeDisabled/hideCloseButton, focus trap and backdrop/Escape behavior remain. Explicitly marked cancel buttons hide when header dismissal exists; primary action fills the mobile sheet width.
- Forms and long content inherit sheets: create/edit trips, expenses and activities, budget, settlements, profile, templates, member lists, sharing, itinerary tools, detail/history, camera and policy content. Short confirmations, member-role selection, More navigation and installation instructions opt into mobilePresentation=dialog. No swipe-to-dismiss gesture is implemented.
- Focused Chrome fixture: 320×568, 390×844, 390×400 and 1440×900 in light/dark. Mobile sheets start at y=48 and end at viewport bottom, long content scrolls, footer fits, no horizontal overflow. Close works; confirmation stays centered/content-sized. No runtime exceptions. TypeScript/scoped ESLint pass. Fixture removed; no smoke test or real-device keyboard test.


### Content-sized bottom sheets (2026-11-03)

- User reported wasted whitespace below the Add Activity submit button. Cause: shared sheet paper forced height to viewport minus 48px. AppDialog now uses height:auto with the same maximum height, and sheet DialogContent uses flex:0 1 auto. Short forms fit their content at the bottom; long forms scroll and still leave at least 48px/top safe inset above. This supersedes the fixed-height page-sheet sizing above.
- Audited form/dialog height rules: the legal gate's 100dvh belongs to its background page, camera sizing belongs to media, and field-row flex rules do not force sheet height. They remain intact.
- Focused Chrome fixture uses actual AddActivityForm, AddExpenseForm, SetBudgetForm and RecordSettlementForm, plus short, footer-action and long shared-dialog cases. Across 390×844, 320×568, 390×400 and 1440×900 (28 cases), mobile end-of-content spacing is 16px (within subpixel rounding), sheets remain bottom-aligned, long content scrolls, and no horizontal overflow/runtime exception was detected. Fixture removed. TypeScript/scoped ESLint checked; no smoke test, backend mutation or real-device keyboard test.


### Trip view switcher visibility (2026-11-03)

- TripFilterBar hides the grid/table toggle below sm (600px) with responsive display, matching its mobile layout. The control remains available from sm upward. Replaces the temporary commented-out toggle that hid it at every width. View selection/data behavior is unchanged.


### Initial-route loading only (2026-11-03)

- AppPageLoadingProvider only aggregates AppLoadingState during the initial loading session for each pathname visit. Seal after no pending registrations for 150ms; later searches/dialog content/refetches use local indicators. A visit ID isolates A → B → A and stale cleanup. This supersedes unconditional overlay registration described above.
- GlobalLoadingHost uses pageOnly to avoid placing a local spinner outside page content; Login submission uses its button loading. AppAvatarStack uses a compact local indicator.
- Chrome fixture passed eight aggregation/navigation/refetch checkpoints with no runtime exceptions. Fixture removed; skip smoke tests. See docs/ui-refresh-loading.vi.md for the grace-period tradeoff.


### Day tabs and itinerary actions (2026-11-03)

- PlanDayTabs distributes all day cells equally across available width with CSS Grid; minimum cell widths are 88px below sm and 104px from sm. When days exceed available space, scroll horizontally instead of compressing text. Shared planner, public trip, overview preview and template itinerary consumers inherit this layout.
- PlanHeader exposes Add Activity, AI suggestions and Publish template according to existing permissions. Checklist, Activity log, Share and Export live in its More menu. User clarification: Use template stays in its original position (beside the title on mobile, in the action group on desktop); Reset day stays beside day metadata in PlanDayToolbar. Reset remains conditional on management rights, a current non-stale day and activities; the existing confirmation remains. Add Activity is not duplicated in PlanDayToolbar.
- TemplateDetail places Use this template and Save/Unsave on one compact row, retaining primary gradient and save/login behavior. Mobile uses available row width; desktop uses content width.
- Focused Chrome fixture: 320/390/768/1440px × VI/EN × light/dark; 1/2/3/12 days, equal widths, selection, overflow, owner/read-only menus and checklist callback checked. Template save API was intercepted for layout/save-state checks; no backend writes or smoke test. Temporary fixture removed. TypeScript and scoped ESLint are the code checks.


### Home spending cards and actions (2026-11-03)

- Below md, replace the three create-trip shortcuts with three compact budget/spent/remaining cards for the active trip directly beneath its banner. Reuse TripBudgetCard and useTripBudgetSummary; remove the lower duplicate mobile budget summary. Desktop retains its detailed budget card.
- Both presentations put Quick create and View expenses in a two-column row below the budget content. QuickCreate uses the existing menu for manual/AI/template choices at every width, with fullWidth only for the budget action row. No-trip state retains creation controls and does not invent financial data.
- Use shared formatCompactCurrency with visible currency codes, full amounts in tooltips/accessibility labels, theme-based metric colors, and one shared initial-page loading registration. Missing budget shows dashes for budget/remaining, not a false over-budget warning. Error states preserve retry.
- User clarification: remove the separate lower Open itinerary button; retain the existing action inside the journey section. View expenses is likewise not duplicated below the journey.
- Focused Chrome with intercepted APIs checks mobile/desktop VI/EN, three metrics/no duplicate budget, no overflow, no-budget/over-budget/large-value/error/no-trip states, and Quick create menu/AI dialog. Light/dark mobile screenshots inspected. Fixture removed; no smoke test or real backend writes. TypeScript/scoped ESLint/diff checks are validation.


### Confirmation sheets (2026-11-03, user clarification)

- AppConfirmDialog now inherits AppDialog's content-sized bottom sheet on mobile instead of forcing mobilePresentation=dialog. Applies to Delete trip and all shared confirmation consumers, superseding the earlier short-confirmation exception. Header close replaces the marked footer cancel button on sheets; confirmation spans the available width. Existing loading/disabled/confirmation callbacks remain.
- Warning/success/default icon styles are passed as an sx callback, fixing the previous object spread of a function that silently dropped semantic icon colors. Desktop retains its centered confirmation layout.
- TypeScript, scoped ESLint and diff checks are verification; no new browser run or smoke test for this adjustment. Shared sheet geometry was checked in the earlier dialog work.

- Confirmation text alignment clarification (2026-11-03): center only the description/body of AppConfirmDialog, including its mobile sheet content wrapper. Keep the header title alignment unchanged. TypeScript/scoped ESLint checks; no browser run for this small style adjustment.

### Explore destination cards (2026-11-04)

- Shared TemplateCard now uses a photo background, readable bottom scrim, two-line title, destination and activity count, with a day-count badge and separate 44px save control. Clicking the image or native content link opens template detail; save and guest-login controls retain their own actions. The eye icon is removed. Missing or failed background images leave the themed gradient visible; no invented ratings are shown.
- Home compact library uses “Cảm hứng cho chuyến đi” / “Inspiration for your next trip” and 200px horizontally scrollable mobile cards. Explore and Saved inherit the shared card; filters, pagination and save API behavior remain. Detailed cost/author information stays in template detail.
- Validation: TypeScript and scoped ESLint pass; diff whitespace checked. No browser validation or smoke test performed.

- Home library action clarification (2026-11-04): “Xem tất cả” now includes the same trailing ArrowForwardRounded icon as “Mở lịch trình”, reusing the existing text AppButton and 44px minimum height. Reference red/green rectangles are annotations, not button borders. Scoped ESLint/diff checks; no smoke test.

- Explore tap feedback correction (2026-11-04): Home “Xem tất cả” disables ripple and uses transparent hover/active backgrounds with a text-color response. TemplateCard and its content link suppress the mobile browser tap highlight. Keyboard focus outlines and save interactions remain. Scoped ESLint and diff checks pass; mobile visual verification remains pending, no smoke test.

### Branded initial startup screen (2026-11-04)

- Base AppStartupScreen centers the existing /icon.svg (88px, priority load) on primary.main with a localized status label. It is server-rendered through AppPageLoadingProvider on the first visit and remains until the existing loading session settles. Child queries continue mounting underneath; no extra minimum delay is added.
- Later pathname visits retain AppLoadingOverlay and local refetch indicators. This is the website startup screen, not the OS-controlled PWA splash. See docs/ui-refresh-loading.vi.md.
- TypeScript/scoped ESLint/diff checks pass. No browser/mobile visual verification or smoke test.

### Simplified trip status UI (2026-11-04)

- The user-facing trip status choices are now Sắp đi / Đang đi / Đã đi / Đã hủy (Upcoming / In Progress / Finished / Cancelled). Shared feature constants in trip-status.ts drive edit choices, both status presentations and grid/table filters.
- DRAFT/PLANNING/CONFIRMED display as Upcoming and filter together; COMPLETED/ARCHIVED display as Finished and filter together. New explicit selections use PLANNING, IN_PROGRESS, COMPLETED or CANCELLED. Edit state retains the original API status until the user changes the choice, so changing other fields does not rewrite legacy statuses. DELETED remains internal and absent from options/filters.
- This simplifies the UI only: backend enum, database records, default DRAFT on creation and permissions are unchanged. Group filters use the existing comma-separated API contract. The more detailed planning/archive distinction is intentionally hidden in the UI.
- TypeScript/scoped ESLint/diff checks pass. An in-memory execution of the TypeScript constants checks four choices, complete/disjoint legacy filter coverage, selectable mappings, VI/EN labels and DELETED exclusion. No browser test, smoke test or application DB migration.

- Trip status naming correction (2026-11-04, user clarification): the four UI choices are exactly “Nháp”, “Đang Đi”, “Hoàn Thành”, “Đã Hủy” (Draft / In Progress / Completed / Cancelled). First explicit choice now writes DRAFT, not PLANNING. Legacy DRAFT/PLANNING/CONFIRMED still group under Nháp; COMPLETED/ARCHIVED under Hoàn Thành. Unchanged edit selections preserve original stored values. Reuses draft/completed translation keys; removes the superseded upcoming/finished keys. TypeScript/scoped ESLint/diff checks; no smoke test.

- Backend trip status simplification (2026-11-04): supersedes the legacy grouping described above. Core TripStatus now has DRAFT/IN_PROGRESS/COMPLETED/CANCELLED plus internal DELETED. Frontend types and filter constants use canonical values only. V8 migration must run before starting the new Core to convert PLANNING/CONFIRMED -> DRAFT and ARCHIVED -> COMPLETED. Tested only on disposable PostgreSQL; not applied to application DB. Rollout and checks: ../trip-budget/tripbudget-core/docs/trip-statuses.vi.md.

### Bottom navigation hover shape (2026-11-04)

- Bottom navigation actions now use 999px pill corners and clip their contents, matching the dock's rounded shape. Disabled MUI ripple for links and More to avoid a second dark overlay during touch. Inactive hover uses action.hover only on fine pointers supporting hover; pressed feedback remains subtle. Selected backgrounds stay transparent and only the icon indicates selection, preserving the existing preference. Keyboard focus outline remains.
- Scoped to AppBottomNavigation. TypeScript/scoped ESLint/diff checks pass. No browser/mobile visual verification or smoke test.

### Shared MUI calendar and trip date ranges (2026-11-04)

- New base AppDatePicker supports default single-date mode (string) and mode=range ([start,end]) with a single MUI X Community DateCalendar. AppCalendarDay highlights endpoints/in-range days; base/utils/calendar.ts owns strict parsing/range selection. Dependencies: @mui/x-date-pickers and dayjs; no Pro package/license.
- Create/edit trips use one Trip dates field. Add/edit expense, settlement date and template-copy start date use the same base in single mode. Values remain YYYY-MM-DD; display DD/MM/YYYY, VI/EN localization, readable Vietnamese weekdays. Shared AppDialog handles mobile sheet/desktop dialog.
- Draft changes apply only after confirmation; close cancels. Same-day trips work; earlier second selection restarts the range. Year/month view changes do not commit range endpoints. Props include minDate/maxDate, error/helperText, disabled and required. Four-state trip status work remains intact.
- Five date/range/timezone tests pass; TypeScript/scoped ESLint/diff checks pass. Independent Chrome fixture checks 320/390/768/1440px, range/draft/cancel/apply, single dates, minDate, keyboard and disabled, with no runtime exceptions; mobile screenshot inspected. Temporary src fixture removed. Existing dev-server fixture did not hydrate, so authenticated integrated forms remain visually unverified. No smoke test/backend writes. Details: docs/calendar.vi.md.

### Shared time picker and body-only loading (2026-11-04)

- Add/EditActivityForm replace native start/end time inputs with one AppTimePicker mode=range. Base also supports single times. MUI Community MultiSectionDigitalClock uses 24h/one-minute steps, draft/apply/cancel, endpoint selection and optional clearing. Preserve HH:mm payloads, optional partial times and the existing same-day end>=start rule. AppPickerField shares the date/time input scaffold. Four time tests and the five calendar tests pass; Chrome fixture checks 320×568/390×844/390×400/768×844/1440×900, interaction, clearing, invalid order, midnight, keyboard/disabled and date-field reuse. No runtime exception. See docs/calendar.vi.md.
- User clarified page loading must not cover ready navigation. AppPageLoadingProvider now lives inside AppShell main; GlobalLoadingHost registers there. Top/bottom bars and form/dialog hosts are outside the scope. Content stays mounted under hidden/inert while a Flexbox content-scope indicator shows; no global backdrop. Initial-pathname aggregation/150ms sealing/local refetch/visit IDs remain.
- Startup is now separate: root AppStartupHost renders AppStartupScreen only through initial hydration, not while API data loads. This supersedes the earlier startup-until-page-settles behavior. Account/policy gates and protected-query timing remain unchanged.
- Loading Chrome fixture uses actual shell/navigation/provider with a stub router and simulated pending sections, not backend: one body indicator; usable header/dock; ready body; local refetch; fresh route and A→B→A checks pass at 320/390/768/1440px. SSR startup icon test, TypeScript/scoped ESLint/diff checks pass. No smoke test, real backend writes, live authenticated-flow or physical-device verification. See docs/ui-refresh-loading.vi.md.

### Flat member sheet and footer invitation (2026-11-04)

- TripMembersDialog follows the user's reference: count in header, short description, flat avatar/name/role/email rows with dividers and right-side action menus. Theme-aware compact RoleBadge uses applyStyles for readable dark colors. AppActionMenu's opt-in minTouchTarget gives member menus 44px targets.
- Full-width neutral pill Invite member lives in AppDialog actions outside the scrolling list. Invitation form opens in a separate shared dialog/sheet; removes duplicate form card/header, retains email/role validation/payload, gradient Send action, pending state and initialShowInvite behavior. Existing member-role/approval/remove/leave permissions and callbacks remain.
- Shared AppDialog adds opt-in showSheetHandle (decorative, mobile sheet only; no swipe dismissal). Other consumers/defaults unchanged. Empty member list uses shared AppEmptyState. VI/EN count label and compact header copy updated.
- TypeScript/scoped ESLint/diff checks pass. Independent Chrome fixture uses actual member components with stubbed hooks/mutations: 320×568/390×844/390×400/768×844/1440×900 in light/dark, long list/email, sticky-outside-scroll footer, invite open/close/empty validation/success payload, Owner/Vice/Member actions, loading/error/empty and EN labels all pass; no runtime exceptions. Mobile dark screenshot inspected. No smoke test/backend writes/live invitations. See docs/member-sheet.vi.md.

- Member invitation button theme correction (2026-11-04): user clarified the reference supplies layout, not custom CTA colors. Footer Invite member now uses AppButton intent=primary with the shared primary.main -> primary.light gradient and shared hover/active/disabled styles. Removed inverse neutral color overrides; retained full width, pill shape and 44px target. Scoped ESLint/diff checks pass; no smoke test.

### Quick-create AI entry uses itinerary planner (2026-11-04)

- AI currently generates an itinerary for a selected trip. QuickCreate now opens `/ai` directly instead of opening CreateTripDialog in AI mode.
- VI/EN menu labels describe itinerary generation. Manual trip creation stays on the existing shared create-trip action; users without a trip can create one from the AI page.

### Direct home trip creation replaces quick-create menu (2026-11-04)

- User approved replacing QuickCreate dropdown with a primary “Tạo chuyến đi” / “Create a trip” button and Add icon. Both overview placements open the existing shared trip dialog directly; retain full-width mobile placement and theme gradient.
- This supersedes the previous QuickCreate AI menu entry. Templates remain accessible through home/explore links; AI remains in the trip itinerary actions and existing AI page.

### Itinerary PNG export replaces browser printing (2026-11-04, latest clarification)

- Implemented `/export/plan/{tripId}` and redirect from legacy `/print/plan/{tripId}`. Plan menu uses image icon and localized Export itinerary images label; removed unused window.print component.
- One day produces one 1080px-wide PNG including rest days, with content-driven height, actual trip cover/dark overlay, theme colors and the project's computed Comfortaa font. Activity thumbnails are unavailable in the current data model. No separate cover page.
- User explicitly requires separate image downloads, no ZIP: Download all images initiates one PNG download per day; retain individual download buttons for browsers restricting multiple downloads. This supersedes the ZIP requirement above.
- Full includeActivities=true plan data preserves all activity order and notes. Generation is local, cancellable between days, cleans up object URLs, reports cover/CORS errors and refuses oversized canvases without truncation.
- Implementation/limits/checks: docs/plan-image-export.vi.md. Skip smoke tests.

### Product name correction (2026-11-04)

- The product is named Trip Plan, not TripBudget. Use Trip Plan in all new product copy, explanations and documentation. Existing tripbudget service/module/directory identifiers are technical names and must not be renamed as part of a UI branding correction.

### Export font-loading failure fixed (2026-11-04)

- Reproduced generic export failure in Chrome with real project font/theme/component: FontFaceSet.load on the full computed font-family rejects when the next/font local Arial fallback cannot load.
- Shared loadCanvasFont loads only the primary project family (400/700), waits for fonts.ready and returns the full stack for Canvas. Actual primary-font failure uses localized fontError.
- Verified mocked three-day trip in Chrome: three 1080×1350 PNG previews, three individual PNG downloads from Download all, no runtime exceptions. Three font regression checks and four rendering checks pass. See docs/plan-image-export.vi.md; do not claim this verifies production trip covers/CORS.

### Export TypeScript readability (2026-11-04)

- User asks for easier-to-read export .ts files. Prefer meaningful variable names, named option objects over positional booleans, explicit interfaces, named limits and short Vietnamese comments explaining non-obvious behavior.
- Rendering now reads as prepare text → determine height → draw background → draw text → create PNG, with small helpers in the same module. Base font/download helpers use descriptive names and are exported through utils/index.ts.
- Keep observable behavior and avoid new libraries/classes. Verified identical layout commands for 0/1/15 activities and identical first-day PNG bytes, plus three separate PNG downloads in a real Chrome fixture.

### Expense split allocation UI (2026-11-04)

- User prefers plain, explicit actions instead of wand/pencil imagery for allocation. Replaced AutoFixHigh icon button with the localized “Điền phần còn lại” / “Fill Remaining” text action below the exact-amount input, minimum 44px height.
- Shared SplitAllocationSection now uses flat member rows with dividers, full-width mobile amount fields and a 190px desktop field. Removed nested card borders/background; retained allocation status feedback and existing calculation/selection behavior for add/edit expense forms.
- Added accessible member checkbox and exact-amount field names. Verified TypeScript, targeted ESLint and diff whitespace; no new tests for this presentation-only change, per task scope and skip-smoke instruction.

### Spending category chart (2026-11-04)

- Added CategorySpendingChart after budget metrics and before the expense table. Reuses AppCard/AppLinearProgress and theme colors, with descending positive category totals, exact amounts and localized shares of all category spending.
- Uses the existing budget summary across the whole trip; expense-table pagination/filters do not change this chart. Shows an empty state for no spending and suppresses chart content on summary errors/stale trip data.
- Existing category limits and budget actions remain in an expandable “Budget details by category” section to avoid repeating the category list on initial view. No backend or settlement-page changes.

### Spending donut replaces category bars (2026-11-04)

- User approved donut with total spending at center and selectable legend. Select a category to show its amount/highlight its segment; click again or Show total spending to reset. Each legend action has aria-pressed, full monetary value and percentage; SVG has a readable accessible name.
- Use CATEGORY_CONFIG shared with CategorySpendingList for matching category colors across donut, legend and budget cards, as explicitly requested. Keep sorted whole-trip category totals; reset selection when trip changes.
- Removed duplicate total amount and stacked multicolor share bar from the expandable budget section. Renamed its heading to Category budget limits; preserve limit controls/warnings and individual category details.
- Verified targeted ESLint/TypeScript and Chrome fixture with matching five-category data: total/selection/reset, matching segment/legend colors and no horizontal overflow at 320/390/768px. No new chart dependency.

### Donut total action remains enabled (2026-11-04)

- Removed disabled={!selectedItem} from Show total spending after user feedback. The action always resets category selection to null, including when the total is already shown; keep the control visually available.

### Donut legend toggles total without a separate button (2026-11-04)

- User prefers removing Show total spending. Clicking the selected legend category again clears selection and restores the center total; choosing another category switches directly. Removed the redundant button and its VI/EN strings. This supersedes the previous always-enabled total action.

### Donut legend clears visual selection on toggle (2026-11-04)

- Legend buttons disable ripple and override hover/active fill to match the actual selected state. Deselecting returns to transparent even while the pointer stays over the button or mobile retains :hover; preserve keyboard focus-visible outline.
- Scoped to category chart legend; shared AppButton behavior stays available elsewhere.

### Friendly expense section copy (2026-11-04)

- Simplified expense page section titles and visible budget labels in VI/EN: Where did your money go?, Budgets by spending group, Your expenses, Planned budget, Spent so far and Budget remaining.
- Prefer everyday wording over consumption/deficit/under-control jargon; keep planned budgets distinct from actual spending and preserve interpolation placeholders. Scoped to expense copy without changing calculations or layout.

### Friendly settlement copy (2026-11-04)

- Shortened settlement VI/EN headings, statuses, descriptions, form labels, validation and deletion/toast messages. Use Split costs, Who pays whom?, Everyone’s share, Payments recorded; avoid debt/settlement/accounting jargon in user-facing Vietnamese.
- Record a payment / Save payment explicitly records money already paid rather than suggesting the app transfers money. Deletion removes the record and recalculates balances; it does not reverse a bank transfer.
- Member totalOwed is the assigned expense share, labeled “Phần cần góp” rather than suggesting it is the outstanding balance. Net balance/status remain distinct. No calculation or permission changes.

### Map providers: Vietmap with OSM fallback (2026-11-05)

- User requests Vietmap as primary after Google Maps Platform billing region rejection; fallback to OSM when missing configuration, errors or no results. This supersedes the Google-only API direction.
- Server-only VIETMAP_API_KEY uses Autocomplete/Search/Place/Matrix v4. NEXT_PUBLIC_VIETMAP_TILE_KEY is a separate domain-restricted tile key. Keep the single .env workflow.
- OSM autocomplete uses Photon, not public Nominatim; routes use OSRM. Preserve authentication/policy gates, cancellation, provider attribution, real distances only and optimization failure on incomplete routes. Public fallback is rate limited per process; use managed/self-hosted endpoints with shared limits for production scale.
- MapLibre renders Vietmap with OSM raster/iframe fallback. Existing external Google Maps links, Google login and Gemini remain independent. Setup, limitations and validation: docs/maps.vi.md. Skip smoke tests.

### Vietmap backend integration review (2026-11-05)

- All dynamic map endpoints use requireMapsAccess (existing Identity/policy verification plus production HTTPS enforcement), validate input and consume shared per-session/per-process budgets before provider calls. Rate limiting covers Vietmap and OSM; matrix budgets count origin×destination elements. Return 429/Retry-After instead of switching provider to bypass the BFF limit.
- Vietmap server calls explicitly use GET with apikey query, HTTPS and redirect:error. Service keys stay server-only; tile key remains the documented browser exception. Matrix POST is the internal BFF contract; upstream Matrix requests remain GET.
- Stream-limit matrix bodies to 96 KiB. HTTPS terminated by a trusted proxy requires explicit MAPS_TRUST_PROXY=true and a proxy that overwrites forwarded headers; production TLS configuration remains a deployment responsibility. Rate counters are per process, not Redis/distributed. Details and tests: docs/maps.vi.md.

### Separate backend owns maps (2026-11-05, latest clarification)

- User explicitly means Spring Boot Core as Your Backend Server. This supersedes the earlier Next.js-provider implementation. Current flow: Web → Next.js transport BFF → Core MapsController/MapsService → Vietmap or OSM. Do not put provider orchestration/key/rate counters back in Next.js.
- VIETMAP_API_KEY moved to Core .env and removed from web. Web uses private CORE_SERVICE_URL and optional domain-restricted NEXT_PUBLIC_VIETMAP_TILE_KEY. Existing service key values were not printed.
- Map BFF forwards HttpOnly cookie access token as Bearer, unwraps Core ApiResponse success and preserves policy/provider/rate errors. Core owns JWT/session/policy, verified user IDs, request budgets, input validation, provider clients and OSM fallback.
- BFF keeps transport HTTPS/body bounds only. Map display/tile exception and external Google Maps links remain. Restart Core and web after configuration migration. Details: docs/maps.vi.md and ../trip-budget/tripbudget-core/docs/maps.vi.md. Skip smoke tests.

### Place search provider labels (2026-11-05)

- User asks to remove OSM/VIETMAP tags from location suggestions because they clutter forms. Remove per-option provider labels in activity and trip destination inputs. Shared AppMapSearchPaper shows copyright once at dropdown footer via AppMapSearchSourcesContext; API source metadata remains. Keep map/route attribution separate.

### Maps code readability (2026-11-05)

- User asks to refactor actual maps code for beginners/Junior following existing project conventions. Prefer descriptive business names, props interfaces and named async steps; keep provider logic at Core and existing API/UI behavior.
- Core map DTOs now follow dtos/request and dtos/response with Request/Response suffixes, replacing MapsData. Web BFF still receives the same JSON contract. Reading guide: docs/maps.vi.md and the linked Core guide.

### Google Maps preview restored (2026-11-05, latest)

- User requests Google Maps preview in the Map tab. AppLocationMap uses the existing project Google iframe URL via getGoogleMapsEmbedUrl; no geocode hook, MapLibre load, service key or tile key in this active preview path.
- This supersedes Vietmap/OSM rendering for the current preview only. Core search/geocoding/matrix still use Vietmap with Photon/OSRM fallback. Keep AppInteractiveMap available; do not move backend API logic into browser or introduce Google Platform keys for this scoped change.
- Beginner file/flow walkthrough: docs/maps.vi.md. Tests verify address/locale encoding, blank state, no geocode import and no service-key exposure. Skip smoke tests/browser checks per project instructions.

### Duplicate distance requests on load (2026-11-05)

- DayTimelineList follows useQueryGet conventions: ref updated in an effect, route-content key instead of array-reference dependency, zero-delay scheduled fetch canceled by cleanup. Preserve refresh for trip/day, ordered activity IDs/locations, language and destination context.
- mapService shares only identical in-flight matrix promises; remove entries on success/failure. Do not cache completed results/localStorage or disable React Strict Mode to hide duplicate effects. Keep consumers' stale-result guards; closing one consumer must not abort a request another is awaiting.
- Regression tests cover effect replay, metadata-only rerenders, changed route inputs, unmount, request coalescing and retry after rejection. docs/maps.vi.md explains flow/limits.

### One .env workflow restored (2026-11-05)

- User wants local and production to use .env. Restored missing scripts/next.mjs already referenced by package scripts, with scripts/env-files.mjs guarding against .env variants except .env.example. Keep Next's own parsing/expansion and normal OS-env precedence; do not invent a custom dotenv parser or silently clear inherited process environment.
- Each service/machine has its own .env values. Do not commit, print, overwrite actual secrets or bake them into Docker images. Git/docker ignores allow .env.example only. Production public variables require build-time configuration and rebuild after changes.
- Core already imports local .env relative to working directory. Docker runtime should mount /app/.env read-only; image no longer forces PORT=8081 over the file. Core default remains 8081 in application.yml.
- docs/environment.vi.md explains local, production, Docker, precedence and Junior reading flow. tests/env-files.test.mjs uses fixtures and mocked CLI, no smoke tests.

### Native Next.js commands, no env wrappers (2026-11-05, latest)

- User explicitly asks to remove scripts/next.mjs and scripts/env-files.mjs after Vercel build failed due to missing ignored .env. package scripts now use next dev/build/start directly. Removed wrapper-only tests; do not restore mandatory-file guards.
- Local/self-host can keep a single .env by convention. Vercel uses platform Environment Variables and does not need the physical file. Standard Next env-file/OS precedence remains; do not commit secrets or generate .env from secrets during build.
- docs/environment.vi.md contains the current Vercel/local setup and supersedes the earlier wrapper workflow. This change does not claim an actual Vercel deployment has passed.

### One Spring Boot backend (2026-11-06)

- User authorized migration of both NestJS Identity and Python AI into Spring Boot while preserving business behavior. Next.js remains the BFF.
- All server routes/helpers use src/base/api/server/backend.ts and server-only CORE_SERVICE_URL (no /api suffix). Do not restore runtime Identity/Python URLs or internal AI keys, including NEXT_PUBLIC variants.
- Browser-facing routes, response envelopes, refresh handling and cookie paths remain. Scanner forwards the caller's Bearer token to Spring; Spring now performs AI processing and policy/session validation.
- Migration/configuration, retained legacy semantics and limitations: ../trip-budget/tripbudget-core/docs/single-backend-migration.vi.md. BFF regression tests: tests/single-backend-bff.test.mjs alongside tests/auth-refresh.test.mjs. Skip smoke tests.

## Shared error state (2026-11-06)

- User requires one common error message, centered horizontally and vertically on mobile AND desktop. Use AppErrorState; do not add resource-specific error titles/descriptions. Full account gate centers the card and logout as one group across the viewport. Page errors center within the available main content; compact errors stay inside their popup/section.
- Preserve query retry callbacks, pending protection, 403/404 recovery navigation, and inline form validation/mutation errors. Keep primary button gradient. Implementation and checks: docs/error-states.vi.md. Skip smoke tests.

### Plan status, expense linking and route saves (2026-11-09)

- User requires activity.status to remain authoritative; never derive/reset completion from expenses on reads or expense writes/deletes.
- Expense create/update links through ExpenseService → PlanService in the existing expense API transaction. PlanOverview uses feature hooks; status/checklist toggle use PATCH. Preserve receipt-upload hook behavior.
- Route order uses one batch API with complete unique day IDs; orderIndex precedes startTime. Route optimization minimizes distance heuristically, keeps chosen start, does not change hours; never claim globally shortest. Details and checks: docs/plan-consistency.vi.md.

### Trip dates and finance UI (2026-11-10)

- TripService synchronizes PlanDay dates via PlanService.synchronizeTripDates within its update transaction. Preserve day/activity IDs and order; soft-hide empty trailing days; reject occupied removed days with 409 TRIP_DATES_HAVE_ACTIVITIES. Restore hidden days on extension to preserve unique trip/day numbering. Keep the existing 30-day generation cap. No live migration.
- useTripPlan includes context tripsVersion to refetch after trip edits. Display dates consistently as DD/MM/YYYY, including day tabs (date only); API/form ISO dates remain. Parse date-only strings as local calendar dates.
- Remaining budget: neutral without a budget, warning at <=15% remaining, error at <=0. Shared getBudgetBalanceTone and AppMetricValue warning tone. Activity and finance summary money uses spent / estimate-or-budget.
- Temporarily hide route optimization/reset controls. Map tab now spans content width at all sizes; retain existing Google iframe single-location preview with a stop selector, not a multi-marker map.
- Mobile expenses/settlements reuse AppFinanceRow; AppTable renderMobileRow preserves controls, sorting/filtering/pagination and permissions. Desktop financial tables remain. Details, tradeoffs and validation: docs/trip-date-finance-ui.vi.md. Skip smoke/browser tests.

### Shared finance rows and itinerary readability (2026-11-10, feedback)

- User explicitly requires reusable responsibilities in base, with one shared implementation across features. AppFinanceRow now serves recent expenses, Finance, payer/split rows and settlement views; amountCaption handles percentage/status below money. Long names/emails wrap, subtitles use full content width, avatars do not shrink. Read-only rows use div, not disabled buttons.
- AppAmountRatio centralizes spent / budget-or-estimate at activity and mobile/desktop finance summaries; highlighted activity money uses palette background and larger spent value. AppStatusChip centralizes readable wrapping status labels; category chips and AppSectionHeader also handle long labels.
- AppTimelineRow leading/railWidth exposes a 64px time rail in ActivityTimelineCard. Time is left of activity title, route distance is a full-width intervening row; remove Fix map link, retain directions and honest unavailable/estimated states. Reuse these components in Home/planner/public/template consumers; do not duplicate itinerary UI in each screen.
- AppSectionLink is the shared lightweight heading navigation for itinerary/expenses; replace the large footer navigation action. Show the short recent-expense section directly instead of the Home show/hide trip-details button.
- Remove repeated trip name/destination from ExpenseOverview and trip badge/subtitle from SettlementOverview. Header/context remains authoritative for selection and permissions.
- Currency utility formats missing/invalid values through numeric-zero formatting to avoid mixed 0 VND vs 0 ₫. Detail dialog uses shared rows, one scroll region and existing marked mobile footer actions. Flow/tradeoffs/verification: docs/trip-date-finance-ui.vi.md. Skip smoke/browser tests.

### Itinerary reference layout (2026-11-10, latest)

- User asks to reference only the supplied left-track + distance/duration layout, not copy place images/ratings/prices. This supersedes the 64px time rail above.
- AppTimelineRail is the shared base for marker rows and route connectors: default 28px, dashed continuous track, hasPrevious/hasNext. AppTimelineRow puts bordered activity content beside it; time precedes the title inside the content. AppCategoryIcon size=24 here, default 40 elsewhere.
- Distance left and duration right between activity cards; wrap groups at narrow widths. Use neutral route/clock icons, preserve actual directions link, estimated/unavailable states. No invented walking mode or distances. Planner/Home/template cards share ActivityTimelineCard; no per-page layout clones. See docs/trip-date-finance-ui.vi.md. Skip smoke/browser tests.

### Logout button color (2026-11-10)

- Shared SidebarUserMenu uses AppButton intent="danger" for logout: red theme text/icon, subtle red background and existing hover/disabled behavior in both menu placements. No custom duplicated styles or logout-flow changes.

### Activity spending highlight (2026-11-10)

- ActivityTimelineCard passes success to shared AppAmountRatio when actualSpent equals a positive estimatedCost, making the amount/background green. Under estimate remains primary; over estimate remains error; missing/zero estimate never implies paid in full. This visual rule does not change activity.status.

### Route duration and alignment (2026-11-10, latest)

- Shared base formatDuration converts seconds into localized hours/minutes with Intl.NumberFormat unit formatting (60 min -> 1 hour). mapService normalizes each matrix duration.text from numeric seconds; raw provider minute text must not bypass the formatter. Keep numeric values, sources and isEstimated untouched; legacy service formatter export delegates to base.
- Distance and duration share AppIconText (13px text/20px line height, 16px icon, center alignment); place the estimated label on its own full-width line below both metrics.
- AppTimelineRail marker now starts at the activity card top edge; remove the former 12px top spacer and obsolete hasPrevious props. Dashed continuation still uses hasNext and marker-free connector rails. Supersedes previous top-spacer/hasPrevious notes.
- Validation: TypeScript, scoped ESLint and tests/route-duration.test.mjs (minute/hour boundaries and raw-provider normalization). Skip smoke/browser tests.

### Timeline rail contrast (2026-11-10)

- Latest user request reverts the contrast adjustment: shared AppTimelineRail uses the previous 1px dashed divider border. Keep the current timeline layout and other changes; do not restore the rejected 2px text.secondary style.

### Home upcoming action and countdown (2026-11-10, applied)

- User approved trying the proposed Home hierarchy: banner with countdown → one next activity/empty-plan action → budget + three recent expenses → community templates last. Replace the multi-day/three-activity Home preview rather than add more sections. Remove the unrelated create-trip footer in the selected trip budget; keep existing creation entry points elsewhere.
- Shared base useCurrentTime updates at minute boundaries/focus, with no server-time hydration assumption. Base date helpers use Asia/Ho_Chi_Minh and calendar-day differences; trip currently has no destination timezone. TripCountdown/feature trip-timing decide before/today/active/last-day/completed/cancelled copy; never mutate status.
- Home uses existing full plan API includeActivities=true and a Plan feature selector across all days, excluding completed/skipped/past records. Explicit in-progress today first, then current scheduled window, then future timed/untimed records. Planned current windows say On the schedule now, not an inferred status. Do not reorder stored routes or derive status from expense totals.
- Reuse ActivityTimelineCard compact, AppEmptyState/Card/SectionLink and AddActivityDialog/useCreateActivity; Home must not duplicate activity cards/forms. Empty-plan actions respect canWrite/canManage. Freeze target day when opening Add; shared dialog planDate displays dd/mm/yyyy in Home and planner. Completed/cancelled trips do not get planning CTAs.
- /plan supports dayId so the Home link opens the selected activity's day via PlanPage → TemplatePlanEntry → PlanOverview initialDayId. Invalid IDs retain fallback and existing server authorization.
- Details, tradeoffs and verification: docs/home-priorities.vi.md. tests/home-priorities.test.mjs covers calendar and next-activity behavior. Skip smoke/browser tests; no backend/schema changes.

### Section link tap highlight (2026-11-10)

- User reports a blue rectangular highlight on View itinerary and asks to prevent it on similar actions. AppSectionLink now composes NextLink with MUI ButtonBase (disableRipple), inheriting the shared transparent native tap highlight and userSelect:none resets already used by app navigation/buttons. Preserve anchor navigation, 44px touch area, hover underline and visible keyboard-focus outline. Apply through base rather than per-feature CSS; do not disable text selection globally.

### Consistent section-heading navigation (2026-11-10)

- User points out differing View all typography/arrows between Recent expenses and Popular destinations. TemplateLibrary compact heading now uses AppSectionLink, matching the other Home section links for 13px type, chevron, spacing, 44px touch area and hover/focus/tap behavior. Do not hand-style another AppButton for this same heading-navigation responsibility. Keep primary form actions as AppButton.

### Section links without underline (2026-11-10, latest)

- User requires no underline on section links. AppSectionLink keeps textDecoration:none in normal, hover, active and focus states; retain the visible keyboard-focus outline and shared chevron/touch styling. This supersedes the earlier hover-underline preference.

### Planner floating add and compact library filters (2026-11-10, latest)

- User requests floating Add activity bottom right and fewer competing planner actions. AppFloatingActionButton is base over AppButton (preserve primary gradient); above mobile dock via existing spacing/safe-area variables, below modal z-index. AppPageContainer floatingAction slot reserves 72px extra bottom clearance only when used. PlanOverview owns permission/day/loading/error guards and opens the existing AddActivityDialog. Remove duplicate header Add.
- PlanHeader now has small AI action and More menu for templates/checklist/logs/export/share/publish; preserve rights/callbacks. This supersedes previous standalone Publish/Use template placement and mobile icon-label actions. Do not recreate floating scaffolding per feature.
- Library filters show search + Filters button, then shared day chips 1/2/3/4+. Clicking selected chip clears duration; no selection means all. Style/sort in shared AppDialog; query debounce/page reset preserved. Base chips expose aria-pressed/group labeling and minimum 44px touch dimensions.
- 4+ sends minDuration=4 to Core, not duration=4 or client-side page filtering. Core controller/service/criteria/repository apply >= before count/pagination. Exact duration remains supported; conflicting/nonpositive filters rejected. Deploy/restart Core before web uses the new bound.
- Details/tests/limitations: docs/planner-actions-library-filters.vi.md. Skip smoke/browser tests; no live migration/DB changes.

### Home empty itinerary compact layout (2026-11-10)

- AppEmptyState has opt-in compact: small icon beside left-aligned title, reduced padding; default centered states stay available. Home TripItineraryPreview reuses it for empty/no-next states.
- Mobile Add activity fills the row; AI is a text action below. From sm use a wrapping row. Preserve 44px tap height, primary gradient, existing permissions and creation/AI flows. See docs/home-priorities.vi.md. Skip smoke/browser tests.

### My trips create floating action (2026-11-10)

- MyTrips uses the shared AppFloatingActionButton in AppPageContainer.floatingAction, matching the planner bottom-right placement, safe area and bottom-navigation clearance. Remove the duplicate header creation action; reuse openCreateTrip and existing translated createNew label. Page container reserves bottom space. Empty-state creation remains available.

### Home empty itinerary list treatment (2026-11-10, latest)

- Supersedes Home compact layout above: TripItineraryPreview uses centered shared AppEmptyState in a dashed bounded area with 16px padding. Add activity has content width below the message; AI stays a secondary text action below. Preserve 44px tap targets and existing flows. AppEmptyState compact remains available; do not duplicate empty-state markup.

### Mobile table filter sheet and section header height (2026-11-10)

- AppSectionHeader must use auto flex-basis for its title in mobile column layout: 160px basis becomes vertical height when stackActionsOnMobile is true. Retain 160px wrapping basis for row layouts.
- AppTable mobile finance rows use a 44px filter icon next to the header; replace inline horizontal column controls with shared AppTableControlsDialog composed from AppDialog/AppSelect/AppTextField. AppDialog supplies bottom-sheet motion on mobile. Draft sort/filters apply together only on Apply; close discards, Reset clears drafts. Existing desktop headers, server filtering/pagination and permissions remain. Details: docs/mobile-table-filters.vi.md. Skip smoke/browser tests.

### Finance filter density and divider (2026-11-10, latest)

- User rejects placing the whole filter form directly in the expense list. Keep header filter icon; AppTableControlsDialog hosts shared AppTableFilterBar, using search and compact filter dropdown styles like TripFilterBar. Mobile sheet / desktop dialog from existing AppDialog. Draft Apply/Reset behavior remains; no per-keystroke requests. AppSelect filter variant supports multi-select labels.
- AppTable owns the divider around the full header row including its filter icon. Remove ExpenseTable's shorter internal border. Preserve the previous flex-basis height fix.

### Preparation checklist sheet layout (2026-11-10)

- ChecklistDialog title is concise Trip preparation (VI/EN), maxWidth sm, existing AppDialog sheet handle. Hide generic subtitle and 0/0 progress when empty. When populated show prepared count and percentage with shared AppLinearProgress; success only for a nonempty completed list.
- AddChecklistForm uses a labeled full-width item field, short example placeholder, then category + 44px Add action in one flex row. Reuse AppTextField/AppSelect/AppButton; preserve readOnly and payload. Guard submits while loading.
- Empty checklist uses shared AppEmptyState compact with dashed boundary. Remove inner fixed-height scroll: AppDialog owns the scrolling region so form/list scroll together. Details: docs/checklist-sheet.vi.md. Skip smoke/browser tests.

### Optional searchable selects (2026-11-10)

- AppSelect supports searchable=false by default and optional searchPlaceholder. Enable per consumer, currently checklist category only. Preserve form/filter/compact styles, SelectChangeEvent values and multiple selection; no automatic app-wide enablement.
- Search is local against option labels, accent/case-insensitive via base matchesSearch (including Vietnamese đ). Keep all option values mounted, hide/disable unmatched rows to retain selected values and avoid out-of-range warnings. Search header is nonselectable; Enter while typing must not submit surrounding forms, arrow keys focus visible options, Escape/Tab keep menu dismissal. Reset query on normal open/close. No search UI for native Select.
- Search copy lives in select namespace VI/EN; no server requests. Details: docs/searchable-select.vi.md. Unit tests tests/select-search.test.mjs cover normalization; skip smoke/browser tests.

### Search directly in select field (2026-11-10, supersedes menu search)

- User clarifies searchable means an editable select field, not a search input inside an opened menu. AppSelect routes searchable=true to internal AppSelectInput (MUI Autocomplete); leave normal/native Select path unchanged. Checklist category remains opted in.
- Type directly to filter local option labels via matchesSearch, including accentless Vietnamese; do not enable freeSolo or commit typed queries. Preserve numeric/string/multiple values, SelectChangeEvent target.value/name, disabled/readOnly/helper/error and controlled selection/open props. Memoize resolved option arrays. Input label is display text; hidden named field retains raw stored values for native form submission.
- Use installed MUI 9 slotProps.input/htmlInput/inputLabel from renderInput params; keep Autocomplete refs/handlers. No more ListSubheader/menu search. tests/select-input.test.mjs verifies selection/event/form adapters without browser tests. Details docs/searchable-select.vi.md.

### Anchored select menus in short forms (2026-11-10, latest)

- User prefers the referenced anchored dropdown that opens above the field when needed, and asks why select variants differ. Supersedes the proposed extra mobile picker: do not add another selection sheet. AppSelect remains the shared facade; plain Select and searchable Autocomplete use their respective underlying controls.
- Plain form/filter/compact menus compose shared useSelectMenu: choose above/below from anchor + visual viewport space, cap at 280px, keep 16px viewport clearance, scroll options. Use Menu variant=menu so selected-item alignment does not shift the popup across the field. Preserve callbacks and caller slot props; recompute on viewport resize/scroll.
- AppSelectInput keeps direct editing and Popper flip/preventOverflow with shared limits; cap list height at min(280px,40dvh). Existing selection/search semantics and filter draft/apply stay intact. tests/select-menu.test.mjs covers constrained sides/viewport offsets. Details docs/searchable-select.vi.md. Skip smoke/browser tests.

### Planner actions beside title (2026-11-10, latest)

- PlanHeader uses shared AppPageHeader.titleActions so AI + icon-only horizontal ellipsis align with the Lịch trình title, with summary/cost below. Existing actions slot remains available to other pages. AppActionMenu triggerIcon configures the icon, minTouchTarget ensures 44px, ariaLabel is translated Itinerary actions. Default icon triggers now expose menu/expanded/controls semantics.
- Below 360px viewport width, move AI into the same menu; otherwise keep it beside the title. Preserve readOnly and existing handler guards for AI/share/publish/logs/export/checklist/templates. Add activity stays in its floating button. No duplicated planner actions component. See docs/planner-header.vi.md. Skip smoke/browser tests.

### Product name Vi Vu (2026-11-10)

- User renamed the product Vi Vu. Use that spelling in both VI/EN UI, app/PWA titles, install/startup copy, public share metadata, policy branding and OTP mail. Web metadata/manifest use base APP_NAME; translated UI keeps existing message keys.
- Internal repository/package/artifact identifiers, API routes, database/schema, cookie/storage keys and PWA id/scope stay compatible. This is a product-name change, not an infrastructure or logo migration. Details docs/vi-vu-brand.vi.md.

### Home budget mobile height correction (2026-11-11)

- Reported on iPhone XS Max: budget cards extend behind recent expenses. OverviewDetails uses content-sized, nonshrinking sections on mobile and equal flex columns from md. Compact TripBudgetCard uses a stretched flex row with flexible content instead of nested percentage heights in an auto-sized grid. Preserve three equal-width metrics and existing data/formatting.
- Verify ESLint and TypeScript; skip smoke/browser tests as requested. Actual Safari/device rendering remains to be confirmed: all three values must be visible above recent expenses, including with larger text and wrapped labels.

### Finance floating creation actions (2026-11-11)

- ExpenseOverview and SettlementOverview use AppPageContainer.floatingAction with shared AppFloatingActionButton for Add expense and Record payment. Remove the header duplicates; retain existing canWrite guards, form callbacks and manager budget action. Shared component owns safe-area/dock clearance and responsive labels; page container reserves bottom space. Details: docs/finance-floating-actions.vi.md. Skip smoke/browser tests.

### Member role save label (2026-11-11)

- EditMemberRoleDialog uses members.saveChanges (VI: Lưu thay đổi; EN: Save changes). InviteMemberForm retains members.sendInvite. This is a label correction only; preserve role permissions and submit flow. Skip smoke/browser tests.

### Budget sheet readability (2026-11-11)

- SetBudgetDialog uses existing AppDialog actions outside scrollable content, with useId/native form association for Save and mobile sheet handle. SetBudgetForm owns values/validation; guard duplicate submits during loading and disable edits. Preserve calculation/payload behavior.
- Short VI/EN title and allocation labels; allocation amount gets its own wrapping row and shared AppLinearProgress. Mobile inputs use 16px text, persistent category labels and no automatic keyboard focus. Existing AppDialog owns safe areas and scrolling.
- Scoped ESLint and TypeScript pass. Skip smoke/browser tests; actual iOS keyboard/viewport behavior remains to be checked on device.

### Receipt scan section (2026-11-11)

- ReceiptScanBanner uses a short translated title, no subtitle and two equal shared buttons: Take photo / Choose file. Use 44px targets, wrapping labels, minWidth 0 and flex wrapping for narrow screens/large text. A single live status announces scanning; actions are disabled while pending. File selection uses a keyboard-accessible native button with a hidden input ref; retain camera, image/PDF scanning, attachment and error behavior.
- Scoped ESLint and TypeScript pass; skip smoke/browser tests. Device rendering and real camera/provider calls remain unverified.

- Receipt scan surface preference: user chose to keep the original gray theme surface (action.hover; action.selected while scanning and behind the icon). Preserve the compact layout, divider border, primary icon and text wrapping.

### Illustrated iPhone installation guide (2026-11-11)

- AppInstallButton opens an AppDialog sheet containing IOSInstallGuide for iOS: three inline SVG schematic illustrations, actual Vi Vu icon, highlighted Share/Add to Home Screen/Add controls, translated labels and image descriptions. Respect theme colors and wrapping; explain iOS/version differences and Safari fallback. Reuse existing footer and scrolling. No image-generation dependency or external image requests.
- Android native prompt and install-store lifecycle are unchanged; installation still requires browser support and user confirmation. Details: docs/pwa-guide.vi.md. Scoped ESLint, TypeScript and diff checks pass; skip smoke/browser tests. Real OS installation remains unverified.



- Safari guide refinement: SafariInstallIllustration reconstructs iOS 18 light-mode Safari toolbar, Share actions and Add to Home Screen confirmation. Use fixed OS colors inside illustrations, theme-aware surrounding guide, VI/EN labels, red target outlines and actual Vi Vu logo. Explicitly label reconstructions, not real screenshots or universal iOS layout. Demo has been removed at user request; only iOS opens the guide, supported browsers open the native install prompt. Scoped lint/TypeScript pass; no browser/device validation.

### Inline itinerary map (2026-11-12, user clarification)

- User only wants the existing map visible without switching tabs. PlanOverview now shows PlanMapPanel above day tabs and timeline in one column at all sizes; remove timeline/map toggle state and buttons. Preserve single-stop Google iframe, selector, pagination, day reset and existing permissions/actions.
- PlanMapPanel uses standard AppLocationMap height (320px mobile / 400px desktop). No two-column rollout or multi-marker/provider change. Details: docs/trip-date-finance-ui.vi.md. Skip smoke/browser tests.

### Multi-stop itinerary map (2026-11-12, latest clarification)

- User explicitly wants numbered stops and connecting lines like the reference plus a similar map UI. This supersedes the single-stop constraint for PlanMapPanel only. Keep the inline one-column layout; no map/timeline toggle.
- Extend shared AppInteractiveMap with MapStop[], selection and fit-all support, retaining its single-coordinate consumers. Use installed MapLibre, configured Vietmap tiles and existing OSM fallback. Route mode must report unavailable/retry rather than silently falling back to a single-marker iframe.
- Feature hook usePlanMapStops resolves loaded activities via existing /maps/location BFF/Core sequentially, shares identical in-flight requests, guards stale results and stops on request failure. No provider orchestration moves out of Core. Keep original activity numbering and explicit load-more/missing-location feedback.
- Draw straight visit-order segments only between adjacent resolved activities; disclose that they are not road directions. Selected stop details retain an external Google Maps link. Keep other AppLocationMap previews unchanged. Docs: docs/maps.vi.md. Unit tests: tests/map-route.test.mjs. Skip smoke/browser tests.

### Activity images (2026-11-12)

- AppImageUploader adds optional tile layout; AppTimelineRow.media slots the shared uploader into ActivityTimelineCard. Planner and Home select/replace/remove photos according to existing permissions; public cards display only. Keep form-style avatar/cover/receipt defaults.
- ACTIVITY_IMAGE uploads use Core Cloudinary, then claim owned pending uploads transactionally. Activity stores image_upload_id/image_url. Card PATCH updates only the image; edit PUT includes optional imageUploadId/removeImage and preserves existing photo when omitted.
- Apply Core db/manual/V10__activity_images.sql before deploying/restarting Core; not applied to application DB. Template snapshots do not publish/copy activity photos. Old uploads become delete_pending; provider cleanup job remains absent. Flow/tradeoffs/checks: docs/activity-images.vi.md. Skip smoke/browser tests.

### Activity photo tile and pending UI (2026-11-12)

- Shared AppImageUploader tile uses 28px corner controls inside 44px touch targets; remove centered choose text over existing photos. Empty tile retains icon/choose label. Pending shows themed overlay/spinner and Saving photo text, disables selection/removal through disabled || loading.
- ActivityCardImage passes pendingFile for temporary preview across upload + attach; restores saved photo on failure and releases Blob URL after completion. Other field-style uploaders retain their UI. Details: docs/activity-images.vi.md. TypeScript/scoped ESLint; skip smoke/browser tests.

### Unobstructed activity photos (2026-11-12, latest feedback)

- Supersedes corner controls: remove visible change/remove overlays from shared uploader tiles. Click the photo to replace; ActivityTimelineCard includes choose/change/remove in its existing action menu. Keep empty choose placeholder and pending overlay.
- useActivityImage owns feature persistence/preview/error state; base AppImageUploader exposes optional inputRef for the same picker. Disable image menu actions while saving; preserve readOnly and form upload controls. TypeScript/scoped ESLint; skip smoke/browser tests.

### Activity image removal synchronization (2026-11-12)

- useActivityImage must retire its saved local result once server image URL or activity identity changes. Never let an acknowledged upload reappear when a later form edit removes the image and props return to a previous URL/null/undefined. Preserve immediate card preview until server acknowledgment.
- Regression: node --test tests/activity-image-state.test.mjs runs the real hook with mocked state/API for upload → acknowledgment → form removal/replacement and failed save. TypeScript/scoped ESLint; skip smoke/browser tests.

### Remove activity photos through edit form (2026-11-12, latest)

- User reverted hover removal and chose removal through the edit form only. Shared tiles have no remove overlay and activity action menus have no remove-photo item. Click the image or choose/change menu action to upload; edit form retains remove + Save. Preserve pending UI and removal synchronization fix.


### LAN development origin (2026-11-13)

- next.config.ts allows hostname 192.168.68.99 through allowedDevOrigins for phone access to Next.js development assets. Restart the dev server after configuration changes; use npm run dev -- --hostname 0.0.0.0 when LAN binding is needed. This is a Next.js development origin rule, separate from backend API CORS. Update the explicit hostname if the LAN IP changes.


### Shared upload thumbnail placeholder (2026-11-13)

- AppImageUploader defaults to cover and provides an ImageOutlined icon when no custom fallback is supplied, including missing/broken image states. Non-avatar fields use theme action.hover/text.secondary instead of the bright avatar background. ProfileForm explicitly opts into avatar and retains initials; EditTripForm uses the shared image placeholder instead of a trip-name initial. Existing file selection, validation, previews, tile layout and persistence stay unchanged.
- Verify scoped ESLint and TypeScript; skip smoke/browser tests per repository instructions.


### Mobile budget action icon (2026-11-13)

- MobileBudgetSummaryCard uses a 44px TuneRounded icon action for both unset and configured budgets, matching the desktop budget adjustment icon. Tooltip/aria-label retain localized setup/edit labels. Preserve existing manager callback guard, budget sheet and amounts; the empty-budget action no longer uses a text button. Scoped ESLint/TypeScript; skip smoke/browser tests.


### Light glass materials and corner hierarchy (2026-11-13)

- User chose subtle glassmorphism and Apple-inspired consistent corner geometry across the UI. Radius tokens in globals.css: detail 4, badge 6, small 8, control 12, card 20, panel 24, dialog 28px; pills/circles/fullscreen remain intentional exceptions. Base wrappers and feature sx now reference tokens rather than arbitrary local radii. Exported itinerary image geometry remains standalone.
- glassSurface(theme, kind) centralizes light/dark surfaces: content cards are translucent without per-item blur, floating overlays/navigation use restrained blur, solid fallback when unsupported or reduced transparency/high contrast. Fullscreen dialogs stay opaque. Native corner-shape squircle is progressive enhancement on large surfaces only.
- Preserve brand palette, font, primary-button gradient and all existing layout/actions/permissions. No new hero/decorations. Details and verification limits: docs/ui-materials.vi.md. TypeScript and full ESLint run; lint has no errors but pre-existing generated MapLibre/unused-code warnings. Skip smoke/browser tests.


### Consistent activity metadata rows (2026-11-13)

- ActivityTimelineCard renders category then non-PLANNED status in a fixed vertical Stack (4px gap, left aligned) instead of flex-wrap deciding per label length. Reuse AppCategoryChip/AppStatusChip with 24px minimum height, 12px text and badge radius token. Preserve existing status visibility, actions, photo, order and spending behavior. Shared consumers inherit the same layout. Scoped ESLint/TypeScript; skip smoke/browser tests.


### Template LAN origin validation (2026-11-13)

- User reported preview 403 with message Invalid origin. proxyTemplate compared browser Origin with Next's internal nextUrl.origin (can be localhost while browsing a LAN IP). Shared server hasSameRequestOrigin compares parsed Origin with incoming Host and nextUrl.protocol, including port; reject missing/null/malformed origins and hosts. Do not accept arbitrary x-forwarded-host or allow all origins. Reverse proxies must preserve the external Host/protocol.
- Keep token requirement, owner authorization and GET behavior. tests/template-origin.test.mjs runs the real proxy with mocked Core transport: LAN/internal URL mismatch, localhost/HTTPS, foreign/missing/invalid/wrong-port/wrong-scheme origins, spoofed forwarded host and malformed Host. Scoped ESLint/TypeScript, no smoke/browser/provider calls. Backend also normalizes optional removeCover for the same submitted payload; restart Core after that fix.


### Template preview action hierarchy (2026-11-13)

- PublishTemplateDialog explicitly marks Edit as secondary instead of inheriting AppButton primary default. Confirm publication retains the primary gradient and mobile primary action layout; editing remains available during preview and disabled while busy. Scoped ESLint/TypeScript; skip smoke/browser tests.


### Incremental UI refinement rule (2026-11-13, latest user attachment)

- New user rule requests safe visual polish preserving approximately 90% identity/layout and all behavior. Supersedes translucent default cards: glassSurface card now stays opaque; floating overlays/navigation retain subtle glass. Preserve all radius tokens, palette, typography, gradient, breakpoints and workflows.
- Shared interactionTransition uses 180ms paint-only transitions and reduced-motion none. AppButton, AppCard, inputs and navigation consume it; interactive cards have pointer-only hover, pressed and visible focus. Error/disabled inputs do not get primary hover borders; helper text wraps. Category chip light colors stay configured; dark colors derive from existing category and theme values.
- Source edits limited to 8 shared style files; no backend/API/messages/dependency edits. Audit, exact file list and verification limits: docs/ui-refinement.vi.md. Scoped ESLint/TypeScript and evaluated theme/helper checks pass; source comparison confirms palette/typography/primary-gradient preservation. Skip smoke/browser tests; no screenshot, device or end-to-end verification claims.


### One-line weekday day tabs (2026-11-13)

- PlanDayTabs shows localized short weekday plus DD/MM on one line (VI T7, 07/11; EN Sat, 07/11). Use existing calendar-safe parseDate and shortWeekdays translations; missing/invalid dates fall back to Day N. Preserve widths, selected colors, callbacks and scroll behavior. Scoped lint/TypeScript and date/translation check; skip smoke/browser tests.


### Member balance filters (2026-11-13)

- User clarified the reference requests All / owes / awaiting repayment filter chips, not a redesign of member rows. MemberBalancesTable reuses AppFilterChipGroup above existing responsive rows/table: ALL includes settled members, OWES filters debtors, OWED filters receivers. Use backend status as supplied; no new balance calculations or API changes. Filters affect member details only, with shared empty state and VI/EN labels.
- Keep existing avatar/amount/details, total member count, overview and payment suggestions. Chips scroll horizontally with existing shared touch/keyboard behavior. Scoped ESLint/TypeScript and evaluation of the real component with isolated state/primitive mocks cover each filter, settled members, empty results and unmodified inputs. Skip smoke/browser tests.


### Settlement section alignment and project shapes (2026-11-13)

- User wants member balance filters aligned with the page-level Who pays whom header, not inset inside a padded card. MemberBalancesTable now puts shared AppSectionHeader and AppFilterChipGroup outside the data card; rows own data padding, AppCard p=0. Remove the feature pill override and inherit existing filter-chip corner geometry.
- SettlementOverview reuses AppSectionHeader for suggestions and payment history. History title/count remain visible even with no recorded payments; remove the duplicate inset history heading. Keep all row details, filter rules, authorization and payment/delete actions. Radius/corner styling comes from shared project components/tokens; no new radius scale or custom curves. Scoped ESLint/TypeScript; skip smoke/browser tests.


### Temporarily hide category budget details (2026-11-13)

- User requested hiding the View budget by category disclosure in Expenses/Budget. ExpenseOverview gates the disclosure and its CategorySpendingList behind local SHOW_CATEGORY_BUDGET_DETAILS=false. Keep category chart, budget controls, component and translations for later restoration; no data/API change. Scoped lint/TypeScript; skip smoke/browser tests.


### Mobile timeline width trial (2026-11-13)

- User approved trying a leftward rail shift to widen activity cards. DayTimelineList owns responsive rail/gap variables: mobile 16px/10px instead of 28px/6px, moving marker center left 6px and card left 8px; sm+ remains 28px/8px. Keep the 28px number badge and photo width. Transparent timeline wrapper allows the marker overhang inside the page inset.
- AppTimelineRail reads the inherited width only when explicit width is absent; AppTimelineRow and ActivityDistanceConnector share the inherited gap so connectors stay aligned. Other consumers retain previous fallback geometry. No negative margins, transforms, page-padding changes or custom radii. Scoped ESLint/TypeScript; skip smoke/browser tests, visual review pending.


### Compact mobile trip cards and header copy (2026-11-13)

- User proposed compact trip rows because a few large cards fill the mobile viewport, then explicitly removed the subtitle under My trips. MyTripsHeader omits its description subtitle. Default grid cards use TripCompactCard below sm: 72px cover at left, solid readable text, dates/destination/description/status/duration/currency, active star, open control and owner-only edit/delete menu. Keep project AppCard/radius/touch targets.
- TripCardItem retains the desktop card at sm+ and calculates owner access once for both responsive presentations; no navigation/API/filter/pagination changes. Do not invent total spending absent from Trip data. Three trips fitting without scrolling depends on viewport/filter height; no such guarantee.
- Scoped lint/TypeScript and evaluation of actual compact component with isolated UI mocks verify selection, active state, owner actions, non-owner restrictions, responsive visibility and description preservation. Skip smoke/browser tests; device layout remains unverified.


### Compact trip trailing actions (2026-11-13)

- Move the compact-card chevron out of the title into a fixed 44px trailing action column alongside the owner action menu. Chevron is a labeled AppButton text action with tooltip and 44px touch target; stack centered as a group independent of title length. Preserve whole-content selection and owner-only edit/delete, with sibling controls rather than nested buttons. Inherit project control radius; no new shape tokens. Scoped lint/TypeScript; skip smoke/browser tests.


### Trip photo-background mobile cards (2026-11-13, latest)

- User chose trying the reference photo as full card background. TripCompactCard uses existing cover with a dark text scrim, white copy and primary.dark fallback; min-height 120px grows for content. Preserve all metadata/active state/owner actions and desktop presentation. Root click opens trip; labeled content ButtonBase supports keyboard and stops duplicate activation; menu remains a sibling and stops propagation through existing AppActionMenu. Remove separate chevron. No absolute/grid layout or new corner tokens.
- Latest feedback reduces the three-dot visual background to 28px using the small radius token while retaining the 44px IconButton hit target. Keep the menu at upper right, subtle dark fill and visible focus. Scoped lint/TypeScript; skip smoke/browser tests, visual contrast and image crop on real devices remain unverified.


### Compact expense detail UI (2026-11-13)

- ExpenseDetailDialog uses an opt-in AppFinanceRow compact mode: name/email share the left group instead of placing email below the taller trailing group. Percent and split status share a wrapping caption row; payer/split avatars use 36px and row padding is slightly tighter. Default shared finance rows retain their previous structure.
- Summary uses solid paper, 16px title, 24px amount, smaller internal spacing; section gap is 16px. Detail group corners use the existing card token; sentence-case title in VI/EN. Preserve emails, amounts, percentages, settled flags, note/receipt and close/edit/readOnly behavior. No business/API changes.
- Scoped lint/TypeScript and actual-component evaluation with mocked primitives verify row data, percentages/statuses, edit/readOnly behavior and immutable expense input. Skip smoke/browser tests; exact row height, long-text rendering and device appearance remain unverified.


### Open selected trip in itinerary (2026-11-13)

- User explicitly requests choosing a trip from My trips to open its itinerary directly. Shared MyTrips.handleSelectTrip still selects the trip, then pushes /plan?tripId=<encoded id> instead of /overview. Mobile card, desktop grid/table and existing open/select actions share the callback. Existing TemplatePlanEntry handles target-trip loading. Keep the global in-page trip switcher behavior unchanged. Scoped ESLint/TypeScript; skip smoke/browser tests.


### Two-column category budget fields (2026-11-13)

- User approved six category limits in a 2×3 layout. SetBudgetForm uses existing Flexbox wrapping and 16px gap: each field flex-basis calc(50% - 8px), minimum min(148px, 100%). Two columns when form width >=312px; narrower sheets wrap to one column without adding viewport breakpoints. Preserve category order, mobile 16px input text, currency suffixes, radius, handlers, automatic total calculation and submit payload. Scoped lint/TypeScript; skip smoke/browser tests.


### Inline budget allocation feedback (2026-11-13)

- User requested a more compact alternative to the separate Allocated panel. SetBudgetForm groups feedback directly below total-budget input: single wrapping label/value row, 4px shared progress and existing remaining/exact/over-limit message. Remove the separate tinted border/padding; do not put extra content into the numeric input.
- Partial allocation uses primary, exact uses success and over-limit uses error. Preserve existing calculations, category handlers, synchronization button, pending guards, submission and 2×3 category layout. Scoped lint/TypeScript; skip smoke/browser tests, device appearance unverified.
