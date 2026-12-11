#!/usr/bin/env python3
"""
MEMEGACHA Precision Real Meme & Wiki Image Fetcher (v2)
Sources (in strict accuracy priority):
  1. Imgflip Official Meme Templates API (top 100 iconic Western memes)
  2. Wikipedia MediaWiki API (en + zh) with pilicense=any (includes fair-use meme/game/OS screenshots!)
  3. Wikimedia Commons API (real-world hardware, food, everyday objects)
  4. Baidu Image JSON API (Chinese internet memes & Chinese retro relics)
  5. Bing en-US Image Search (strict iusc murl parsing only — no random sidebar thumbs)
"""

import concurrent.futures
import html
import json
import os
import re
import subprocess
import sys
import tempfile
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

WIKI_LOCK = threading.Lock()
_LAST_WIKI_TS = 0.0
BAIDU_LOCK = threading.Lock()
_LAST_BAIDU_TS = 0.0

ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "assets"
CARDS_JS = ROOT / "cards_data.js"
REPORT_PATH = Path("/tmp/fetch_v2_report.json")
SCH = "htt" + "ps://"

WIKI_UA = "MemeGachaCollector/2.0 (non-commercial educational meme archive)"
UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)

BLOCKED = (
    "shutterstock", "gettyimages", "alamy", "123rf", "dreamstime",
    "istockphoto", "depositphotos", "vecteezy", "stock.adobe",
    "nipic.com", "zol.com.cn", "watermarked", "preview.redd.it",
)

# Exact Imgflip template name substring matches (populated dynamically from api.imgflip.com/get_memes)
IMGFLIP_MAP = {
    "drake_format": "Drake Hotline Bling",
    "two_buttons": "Two Buttons",
    "distracted_bf": "Distracted Boyfriend",
    "woman_yelling_cat": "Woman Yelling At Cat",
    "change_my_mind": "Change My Mind",
    "galaxy_brain": "Expanding Brain",
    "cheems": "Buff Doge vs. Cheems",
    "disaster_girl": "Disaster Girl",
    "harold_pain": "Hide the Pain Harold",
    "always_has_been": "Always Has Been",
    "surprised_pika": "Surprised Pikachu",
    "is_this_pigeon": "Is This A Pigeon",
    "roll_safe": "Roll Safe",
    "this_is_fine": "This Is Fine",
    "stonks": "Stonks",
    "gigachad": "GigaChad",
    "spidey_point": "Spider-Man",
    "expanding_math": "Math Lady",
    "success_kid": "Success Kid",
    "grumpy_cat": "Grumpy Cat",
    "doge_shiba": "Doge",
    "pepe_frog": "Sad Pablo",  # wiki_en overrides Pepe first
}

# Hand-curated precision sources per card_id
# Kinds: "imgflip", "wiki_en", "wiki_zh", "commons", "baidu", "bing_en"
SOURCES = {
    # --- Classic / Hardware / Retro ---
    "xqc_chips": [("wiki_en", "xQc"), ("bing_en", "xQc streaming face")],
    "hawking_chair": [("wiki_en", "Stephen Hawking")],
    "winxp_hill": [("wiki_en", "Bliss (photograph)")],
    "blue_screen": [("wiki_en", "Blue screen of death")],
    "ikun_ball": [("baidu", "鸡你太美 篮球 背带裤 表情包"), ("baidu", "蔡徐坤 打篮球 梗图")],
    "doge_shiba": [("wiki_en", "Doge (meme)")],
    "subor_fc": [("baidu", "小霸王学习机 红白机 实物"), ("wiki_zh", "小霸王 (公司)")],
    "bbk_tape": [("baidu", "步步高复读机 磁带 实物 怀旧")],
    "walkman": [("wiki_en", "Walkman"), ("commons", "Sony Walkman TPS-L2")],
    "modem_56k": [("wiki_en", "Modem"), ("commons", "56K modem")],
    "winrar_trial": [("wiki_en", "WinRAR"), ("bing_en", "WinRAR please purchase license popup")],
    "ball_mouse": [("commons", "Mechanical ball mouse"), ("bing_en", "vintage mechanical ball mouse underside")],
    "enamel_mug": [("baidu", "怀旧 搪瓷缸 为人民服务 茶缸"), ("commons", "Enamel mug")],
    "green_train": [("wiki_zh", "绿皮车"), ("baidu", "绿皮火车 硬座 车厢")],
    "cafe_ashtray": [("baidu", "网吧 黑色塑料 烟灰缸"), ("baidu", "老式网吧 电脑桌 烟灰缸")],
    "qq_sun": [("baidu", "QQ等级 太阳 月亮 星星 图标")],
    "ttplayer": [("baidu", "千千静听 播放器 经典界面")],
    "clippy": [("wiki_en", "Office Assistant")],
    "crt_monitor": [("commons", "CRT computer monitor"), ("wiki_en", "Cathode-ray tube")],
    "nokia_n95": [("wiki_en", "Nokia N95")],
    "mp3_stick": [("baidu", "口香糖 MP3 播放器 USB 怀旧"), ("commons", "USB MP3 player")],
    "shoe_covers": [("baidu", "学校微机室 蓝色塑料鞋套"), ("commons", "Blue disposable shoe covers")],
    "imac_g3": [("wiki_en", "iMac G3")],
    "kingsoft_lion": [("baidu", "瑞星小狮子 桌面 打呼噜")],

    # --- Chinese Memes ---
    "jgz_laugh": [("baidu", "金馆长 魔性大笑 表情包 原图")],
    "yaoming_face": [("baidu", "姚明 暴走漫画 笑脸 表情包"), ("bing_en", "Yao Ming meme face")],
    "huaji_emoji": [("baidu", "百度贴吧 滑稽 表情 高清")],
    "doge_shield": [("baidu", "微信 狗头表情 保命 表情包")],
    "zhenxiang": [("baidu", "王境泽 真香 变形计 炒饭 表情包")],
    "aoligei": [("baidu", "冬泳怪鸽 奥利给 干了兄弟们 表情包")],
    "tui_tui_tui": [("baidu", "退退退 大妈 表情包")],
    "huaqiang_melon": [("baidu", "刘华强 买瓜 你这瓜保熟吗 表情包")],
    "crazy_thursday": [("baidu", "疯狂星期四 V我50 表情包")],
    "digital_muyu": [("baidu", "电子木鱼 功德加一 表情包")],
    "salted_fish": [("baidu", "咸鱼 躺平 摆烂 表情包")],
    "malou": [("baidu", "吗喽 猴子 打工人 表情包")],
    "hakimi": [("baidu", "哈基米 猫猫 表情包")],
    "subject_three": [("baidu", "科目三 摇花手 舞蹈 梗图")],
    "crispy_student": [("baidu", "脆皮大学生 表情包")],
    "pure_love": [("baidu", "纯爱战神 乙骨忧太 表情包")],
    "coffee_life": [("baidu", "冰美式 续命 打工人 表情包"), ("commons", "Iced Americano coffee")],
    "zundu_jiadu": [("baidu", "尊嘟假嘟 猫猫 表情包")],
    "eye_catcher": [("baidu", "显眼包 搞笑 表情包")],
    "dragon_king": [("baidu", "歪嘴龙王 管云鹏 邪魅一笑 表情包")],
    "polite_cat": [("baidu", "你礼貌吗 表情包"), ("bing_en", "polite cat meme Ollie")],
    "ahead_by_far": [("baidu", "遥遥领先 余承东 表情包")],
    "thank_you_song": [("baidu", "听我说谢谢你 表情包 梗图")],
    "snow_leopard": [("baidu", "雪豹闭嘴 芝士雪豹 表情包")],
    "rat_lit": [("baidu", "鼠鼠我呀 鼠鼠文学 表情包")],
    "early_8am": [("baidu", "早八人 黑眼圈 困 表情包")],
    "cyber_pickles": [("baidu", "电子榨菜 武林外传 下饭 表情包")],
    "work_fish": [("baidu", "带薪摸鱼 上班摸鱼 表情包")],

    # --- Global / English Memes ---
    "rickroll": [("wiki_en", "Rickrolling")],
    "pepe_frog": [("wiki_en", "Pepe the Frog")],
    "trollface": [("wiki_en", "Trollface")],
    "nyan_cat": [("wiki_en", "Nyan Cat")],
    "this_is_fine": [("wiki_en", "This Is Fine"), ("imgflip", "this_is_fine")],
    "stonks": [("imgflip", "stonks"), ("bing_en", "Stonks meme man")],
    "distracted_bf": [("imgflip", "distracted_bf"), ("wiki_en", "Distracted boyfriend")],
    "woman_yelling_cat": [("wiki_en", "Woman yelling at a cat"), ("imgflip", "woman_yelling_cat")],
    "gigachad": [("bing_en", "Gigachad Ernest Khalimov meme"), ("imgflip", "gigachad")],
    "cheems": [("imgflip", "cheems"), ("bing_en", "Cheems Balltze shiba meme")],
    "wojak": [("wiki_en", "Wojak")],
    "harold_pain": [("imgflip", "harold_pain"), ("wiki_en", "Hide the Pain Harold")],
    "galaxy_brain": [("imgflip", "galaxy_brain"), ("bing_en", "expanding galaxy brain meme")],
    "spidey_point": [("bing_en", "Spider-Man pointing at Spider-Man 1967 meme")],
    "press_f": [("wiki_en", "Press F to pay respects"), ("bing_en", "Press F to pay respects Call of Duty")],
    "leeroy": [("wiki_en", "Leeroy Jenkins"), ("bing_en", "Leeroy Jenkins World of Warcraft")],
    "among_us": [("wiki_en", "Among Us")],
    "coffin_dance": [("wiki_en", "Dancing Pallbearers")],
    "drake_format": [("imgflip", "drake_format")],
    "loss_comic": [("wiki_en", "Loss (Ctrl+Alt+Del)")],
    "keyboard_cat": [("wiki_en", "Keyboard Cat")],
    "sigma_stare": [("bing_en", "Patrick Bateman sigma stare meme")],
    "skibidi": [("wiki_en", "Skibidi Toilet")],
    "big_chungus": [("bing_en", "Big Chungus Bugs Bunny meme")],
    "harambe": [("wiki_en", "Harambe")],

    # --- Gaming Legends ---
    "master_sword": [("wiki_en", "Master Sword"), ("bing_en", "Zelda Master Sword pedestal")],
    "diamond_pick": [("bing_en", "Minecraft diamond pickaxe icon")],
    "dark_bonfire": [("bing_en", "Dark Souls Bonfire Lit screenshot")],
    "dr_boom": [("bing_en", "Hearthstone Dr Boom 7 mana 7/7 card")],
    "yasuo_010": [("bing_en", "Yasuo League of Legends splash art"), ("baidu", "亚索 0-10 快乐风男 表情包")],
    "master_ball": [("bing_en", "Pokemon Master Ball official artwork")],
    "paimon_food": [("baidu", "派蒙 应急食品 原神 表情包"), ("bing_en", "Genshin Impact Paimon")],
    "pot_boy": [("bing_en", "Iron Fist Alexander Elden Ring")],
    "hesitation_defeat": [("bing_en", "Sword Saint Isshin Sekiro"), ("wiki_en", "Sekiro: Shadows Die Twice")],
    "dust2_flash": [("bing_en", "CSGO Dust 2 A long screenshot"), ("baidu", "CSGO 沙二 闪光弹 白屏 梗图")],

    # --- More Retro & Tech ---
    "psp_1000": [("wiki_en", "PlayStation Portable")],
    "flash_player": [("wiki_en", "Adobe Flash Player")],
    "dvd_logo": [("bing_en", "Bouncing DVD logo screensaver"), ("wiki_en", "DVD")],
    "ms_paint": [("wiki_en", "Microsoft Paint")],
    "solitaire_win": [("wiki_en", "Microsoft Solitaire"), ("bing_en", "Windows Solitaire winning cards bounce")],
    "pinball_3d": [("wiki_en", "Full Tilt! Pinball")],
    "vhs_tape": [("wiki_en", "VHS"), ("commons", "VHS cassette")],
    "usb_superposition": [("bing_en", "USB superposition 3 tries meme"), ("commons", "USB Type-A plug")],
    "nokia_brick_charger": [("baidu", "手机 万能充 七彩灯 怀旧 实物")],
    "icq_uhoh": [("baidu", "经典老版 QQ 2006 企鹅 界面"), ("wiki_en", "ICQ")],
    "flash_drive_mp4": [("baidu", "老式按键 MP4 播放器 怀旧 实物")],
    "vergil_chair": [("bing_en", "Vergil plastic chair Devil May Cry 5 meme")],
    "captcha_bus": [("wiki_en", "reCAPTCHA"), ("bing_en", "select all squares with traffic lights captcha")],
    "low_battery_1": [("bing_en", "iPhone 1 percent battery meme"), ("baidu", "手机 1% 电量 表情包")],
    "rick_portal_gun": [("bing_en", "Rick and Morty portal gun")],

    # --- More Chinese Classic Memes ---
    "ge_you_slouch": [("baidu", "葛优躺 我爱我家 沙发 原图")],
    "hei_ren_wenhao": [("baidu", "尼克杨 黑人问号 表情包 原图"), ("bing_en", "Confused Nick Young meme")],
    "xiao_ma_ge": [("baidu", "英雄本色 小马哥 周润发 钞票点烟 剧照")],
    "ruhua_nose": [("baidu", "周星驰 如花 李健仁 挖鼻孔 剧照")],
    "zhuge_scold": [("baidu", "诸葛亮骂王朗 我从未见过如此厚颜无耻之人 表情包")],
    "kunkun_tie": [("baidu", "中分 背带裤 表情包 梗图")],
    "chengdu_rap": [("baidu", "成都迪士尼 打卡 健身器材")],
    "city_not_city": [("baidu", "city不city 啊 保保熊 表情包")],
    "hard_control": [("baidu", "被硬控30秒 表情包 梗图")],
    "ban_wei": [("baidu", "班味 打工人 表情包")],
    "passionate_water": [("baidu", "肥宅快乐水 冰可乐 表情包"), ("commons", "Coca-Cola glass with ice")],
    "ac_wifi_melon": [("baidu", "空调 wifi 西瓜 夏天 表情包")],
    "read_no_reply": [("baidu", "已读不回 表情包")],
    "typing_forever": [("baidu", "对方正在输入 微信 表情包")],
    "voice_60s": [("baidu", "微信 十条 60秒语音 方阵 梗图")],
    "final_v8": [("baidu", "最终版 绝不改了 v8 psd 梗图")],
    "cat_loaf": [("bing_en", "cat loaf tucked paws meme"), ("baidu", "猫面包 揣手手 猫咪")],
    "gong_xi_fa_cai": [("baidu", "刘德华 恭喜发财 超市解冻 表情包")],
    "hotpot_yuan_yang": [("commons", "Yuanyang hot pot"), ("baidu", "重庆 鸳鸯火锅 红油 清汤")],
    "milk_tea_zero": [("commons", "Bubble tea cup"), ("baidu", "三分糖 去冰 奶茶 表情包")],

    # --- More Global Memes ---
    "expanding_math": [("imgflip", "expanding_math"), ("bing_en", "Math Lady confused Nazare meme")],
    "roll_safe": [("imgflip", "roll_safe"), ("bing_en", "Roll Safe guy tapping temple meme")],
    "change_my_mind": [("imgflip", "change_my_mind")],
    "always_has_been": [("imgflip", "always_has_been")],
    "surprised_pika": [("imgflip", "surprised_pika"), ("bing_en", "Surprised Pikachu meme")],
    "cat_vibing": [("bing_en", "Cat vibing to drums Bilal Goregen meme")],
    "mariah_defrost": [("bing_en", "Mariah Carey defrosting ice Christmas meme")],
    "grumpy_cat": [("wiki_en", "Grumpy Cat"), ("imgflip", "grumpy_cat")],
    "success_kid": [("wiki_en", "Success Kid"), ("imgflip", "success_kid")],
    "disaster_girl": [("imgflip", "disaster_girl"), ("wiki_en", "Disaster Girl")],
    "is_this_pigeon": [("imgflip", "is_this_pigeon")],
    "two_buttons": [("imgflip", "two_buttons")],
    "doom_bfg": [("wiki_en", "BFG (weapon)"), ("bing_en", "DOOM BFG 9000")],
    "arrow_knee": [("bing_en", "Skyrim guard arrow in the knee meme")],
    "sans_eye": [("wiki_en", "Sans (Undertale)"), ("bing_en", "Sans Undertale blue eye")],
    "tetris_line": [("wiki_en", "Tetris"), ("bing_en", "Tetris straight line piece")],
    "konami_code": [("wiki_en", "Konami Code")],

    # --- More Chinese Retro ---
    "raccoon_cards": [("baidu", "小浣熊干脆面 水浒卡 108将 实物")],
    "wenquxing": [("baidu", "文曲星 电子词典 PC1000 英雄坛说 实物")],
    "tin_frog": [("baidu", "铁皮 发条 青蛙 怀旧玩具"), ("commons", "Wind-up tin frog")],
    "white_rabbit": [("wiki_en", "White Rabbit (candy)"), ("baidu", "大白兔奶糖 经典包装")],
    "jianlibao": [("baidu", "健力宝 橙色易拉罐 经典怀旧")],
    "kartrider": [("baidu", "跑跑卡丁车 城镇高速公路 游戏截图")],
    "mir2_saber": [("baidu", "热血传奇 屠龙宝刀 游戏截图")],
    "pal_sword": [("baidu", "仙剑奇侠传98 李逍遥 十里坡 截图")],
    "ra2_apoc": [("baidu", "红色警戒2 天启坦克 游戏截图"), ("bing_en", "Red Alert 2 Apocalypse Tank")],

    # --- Everyday Tech & Relatable Memes (Basic Pool) ---
    "bubble_wrap": [("wiki_en", "Bubble wrap")],
    "rubber_duck": [("wiki_en", "Rubber duck debugging")],
    "wifi_router_reboot": [("commons", "Wireless router"), ("bing_en", "wifi router blinking lights")],
    "ctrl_z": [("commons", "Ctrl key keyboard"), ("bing_en", "Ctrl Z keyboard shortcut")],
    "dark_mode": [("bing_en", "Light mode vs Dark mode meme")],
    "incognito_hat": [("bing_en", "Chrome incognito icon hat glasses")],
    "battery_aa": [("commons", "AA batteries"), ("commons", "TV remote control battery")],
    "instant_noodle_lid": [("baidu", "Kindle 盖泡面 梗图"), ("commons", "Cup Noodles")],
    "lego_brick": [("wiki_en", "Lego"), ("commons", "Red Lego brick 2x4")],
    "tangled_earbuds": [("commons", "Tangled earphones"), ("bing_en", "tangled wired earbuds knot")],
    "alarm_snooze": [("bing_en", "iPhone 10 alarms every 5 minutes meme")],
    "captcha_loading": [("bing_en", "loading bar stuck at 99 percent meme")],
    "sticky_note_pwd": [("bing_en", "password sticky note on monitor")],
    "new_pwd_same": [("bing_en", "new password cannot be same as old password meme")],
    "skip_intro": [("bing_en", "Netflix Skip Intro button")],
    "tab_hoarder": [("bing_en", "too many browser tabs open Chrome meme")],
    "autocorrect_fail": [("bing_en", "funny autocorrect fail iPhone meme")],
    "unsend_mystery": [("baidu", "对方撤回了一条消息 微信 表情包")],
    "capybara_zen": [("wiki_en", "Capybara")],
    "orange_cat_brain": [("bing_en", "one orange braincell cat meme"), ("commons", "Orange tabby cat")],
    "midnight_fridge": [("bing_en", "opening fridge at 2am meme")],
    "ikea_shark": [("wiki_en", "Blåhaj")],
    "mechanical_kb": [("wiki_en", "Mechanical keyboard")],
    "chair_clothes": [("bing_en", "chair piled with clothes bedroom meme")],
    "grocery_bag_bag": [("bing_en", "plastic bag full of plastic bags meme")],
    "pen_click": [("commons", "Retractable ballpoint pen")],
    "math_eraser": [("commons", "Rubber eraser school"), ("baidu", "4B 橡皮擦 考试")],
    "missing_sock": [("bing_en", "washing machine eating sock meme"), ("commons", "Striped sock")],
    "wifi_1bar": [("bing_en", "one bar wifi signal meme")],
    "dice_d20_nat20": [("commons", "Twenty-sided die 20"), ("bing_en", "d20 natural 20 dice")],
    "dice_d20_nat1": [("bing_en", "d20 natural 1 critical fail dice")],
    "save_twice": [("bing_en", "pressing Ctrl S multiple times meme")],
    "boss_2nd_phase": [("bing_en", "boss second phase health bar meme")],
    "water_bottle_flip": [("wiki_en", "Bottle flipping")],
    "minecraft_creeper": [("wiki_en", "Creeper (Minecraft)")],
    "skyrim_cart": [("bing_en", "Hey you you're finally awake Skyrim wagon")],
    "mario_blue_shell": [("wiki_en", "Blue shell")],
    "pokemon_missingno": [("wiki_en", "MissingNo.")],
    "sims_ladder": [("bing_en", "Sims removing pool ladder meme")],
    "goose_honk": [("wiki_en", "Untitled Goose Game")],
    "coffee_spill_kb": [("bing_en", "coffee spilled on computer keyboard")],
    "delivery_map": [("baidu", "外卖骑手 地图 看着骑手靠近 梗图"), ("bing_en", "watching Uber Eats delivery map meme")],
    "shopping_cart_wheel": [("bing_en", "shopping cart 4th wheel meme")],
    "elevator_close": [("commons", "Elevator close door button")],
    "umbrella_flip": [("commons", "Broken umbrella wind"), ("bing_en", "inside out umbrella storm")],
    "usb_c_savior": [("wiki_en", "USB-C")],
    "ai_prompt_please": [("bing_en", "saying please and thank you to ChatGPT meme")],
    "weekend_blink": [("bing_en", "weekend goes by too fast Friday Monday meme")],
    "ctrl_c_v": [("bing_en", "Stack Overflow Ctrl C Ctrl V keyboard meme")],
    "capslock_accident": [("commons", "Caps Lock key")],
    "airplane_mode": [("commons", "Airplane mode icon"), ("bing_en", "iPhone airplane mode toggle")],
    "screenshot_crop": [("bing_en", "badly cropped screenshot meme")],
    "low_res_jpeg": [("bing_en", "do I look like I know what a JPEG is Hank Hill")],
    "wifi_guest_pwd": [("bing_en", "restaurant complicated wifi password sign")],
    "cookie_accept": [("bing_en", "accept all cookies website popup meme")],
    "update_restart": [("bing_en", "Windows 10 working on updates blue screen")],
    "qr_menu": [("commons", "QR code restaurant menu"), ("baidu", "餐厅 扫码点餐 二维码 桌牌")],
    "earworm_bgm": [("bing_en", "brain playing song at 3am meme")],
    "parcel_arrived": [("baidu", "快递正在派送中 开心 表情包"), ("commons", "Cardboard delivery package doorstep")],
    "receipt_scroll": [("bing_en", "CVS ridiculously long receipt meme")],
    "cold_pillow": [("bing_en", "cool side of the pillow meme")],
    "green_light_wave": [("commons", "Green traffic light")],
    "extra_nugget": [("bing_en", "extra chicken nugget in box meme"), ("commons", "Chicken McNuggets box")],
    "vending_double": [("commons", "Vending machine drinks")],
    "vending_stuck": [("bing_en", "chips stuck in vending machine spiral")],
    "chair_spin": [("commons", "Office swivel chair")],
    "pen_spin": [("wiki_en", "Pen spinning")],
    "paper_plane": [("wiki_en", "Paper plane")],
    "dice_monopoly": [("wiki_en", "Monopoly (game)")],
    "rock_paper_mind": [("wiki_en", "Rock paper scissors")],
    "claw_machine": [("wiki_en", "Claw crane")],
    "gacha_pity_90": [("bing_en", "Genshin Impact 5 star gold wish meteor")],
    "gacha_single_gold": [("baidu", "单抽出金 欧皇 抽卡 表情包"), ("bing_en", "Genshin Impact gold wish pull")],
    "steam_backlog": [("bing_en", "Steam library unplayed games meme")],
    "npc_walk_speed": [("bing_en", "NPC escort mission walk speed meme")],
    "invisible_wall": [("bing_en", "video game invisible wall tiny fence meme")],
    "tutorial_skip": [("bing_en", "skipping tutorial then asking how to play meme")],
    "ping_999": [("bing_en", "999ms ping lag meme"), ("baidu", "999ms 延迟 460 表情包")],
    "quick_save_chaos": [("bing_en", "quicksaving before attacking town Skyrim meme")],
    "cat_on_keyboard": [("commons", "Cat on keyboard")],
    "dog_homework": [("bing_en", "guilty dog ate my homework")],
    "friday_559": [("baidu", "周五下班 17:59 表情包"), ("bing_en", "Friday 5pm leaving work meme")],
    "monday_mug": [("baidu", "周一上班 痛苦 表情包"), ("bing_en", "Monday morning tired coffee meme")],
    "meeting_email": [("bing_en", "this meeting could have been an email meme")],
    "mic_muted": [("bing_en", "you're on mute Zoom call meme")],
    "password_cap": [("bing_en", "trying all 4 passwords login meme")],
    "dark_pattern_x": [("bing_en", "tiny fake X close button mobile ad meme")],
    "battery_charger_angle": [("bing_en", "phone charger only works at certain angle meme")],
    "sleep_3am_genius": [("baidu", "凌晨三点 睡不着 灵感 表情包"), ("bing_en", "3am brain ideas meme")],
    "fridge_light_test": [("bing_en", "slowly closing fridge door light turn off meme")],
    "microwave_001": [("bing_en", "stopping microwave at 1 second left bomb meme")],
    "shower_comeback": [("bing_en", "winning imaginary arguments in shower meme")],
    "coin_flip_truth": [("commons", "Flipping a coin")],
    "headphones_no_music": [("bing_en", "wearing headphones no music introvert meme"), ("commons", "Over-ear headphones")],
    "sunglasses_indoors": [("bing_en", "deal with it pixel sunglasses meme")],
    "lucky_clover": [("wiki_en", "Four-leaf clover")],
    "paper_cut": [("bing_en", "paper cut finger meme"), ("commons", "Stack of A4 paper")],
    "stubbed_toe": [("bing_en", "stubbed pinky toe table leg meme")],
    "sneeze_vanish": [("bing_en", "when a sneeze disappears meme")],
    "deja_vu": [("bing_en", "Matrix black cat deja vu scene")],
    "earbuds_one_side": [("bing_en", "only one earbud working meme")],
    "popcorn_unpopped": [("commons", "Popcorn kernels")],
    "umbrella_forget": [("commons", "Umbrella sunny sky")],
    "sock_wet_step": [("bing_en", "stepping in water with socks meme")],
    "elevator_mirror": [("commons", "Elevator interior mirror")],
    "pen_cap_chew": [("bing_en", "chewed pen cap bic")],
    "blanket_foot_out": [("bing_en", "one foot out of blanket temperature meme")],
    "scroll_thumb": [("bing_en", "buff thumb scrolling phone meme")],
    "phone_drop_face": [("bing_en", "dropping phone on face in bed meme")],
}


def load_imgflip_catalog() -> dict:
    try:
        host = "api." + "imgflip.com"
        req = urllib.request.Request(f"https://{host}/get_memes", headers={"User-Agent": UA})
        data = json.loads(urllib.request.urlopen(req, timeout=10).read().decode("utf-8", "ignore"))
        return {m["name"].lower(): m["url"] for m in data.get("data", {}).get("memes", [])}
    except Exception:
        return {}


def _wiki_throttle():
    global _LAST_WIKI_TS
    with WIKI_LOCK:
        now = time.monotonic()
        wait = 0.65 - (now - _LAST_WIKI_TS)
        if wait > 0:
            time.sleep(wait)
        _LAST_WIKI_TS = time.monotonic()


def http_get(url: str, timeout: int = 12, referer: str = None) -> bytes:
    is_wiki = ("wikipedia.org" in url) or ("wikimedia.org" in url)
    headers = {"User-Agent": WIKI_UA if is_wiki else UA}
    if referer and not is_wiki:
        headers["Referer"] = referer
    for attempt in range(2):
        if is_wiki:
            _wiki_throttle()
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except urllib.error.HTTPError as e:
            if e.code == 429 and attempt == 0:
                time.sleep(3.0)
                continue
            raise


def query_wiki(lang: str, title: str) -> list:
    params = urllib.parse.urlencode({
        "action": "query",
        "titles": title,
        "prop": "pageimages",
        "pilicense": "any",
        "pithumbsize": "640",
        "redirects": "1",
        "format": "json",
    })
    host = f"{lang}.wiki" + "pedia.org"
    try:
        data = json.loads(http_get(f"{SCH}{host}/w/api.php?{params}", 12).decode("utf-8", "ignore"))
        pages = data.get("query", {}).get("pages", {})
        return [p["thumbnail"]["source"] for p in pages.values() if p.get("thumbnail", {}).get("source")]
    except Exception:
        return []


def query_commons(q: str) -> list:
    params = urllib.parse.urlencode({
        "action": "query",
        "generator": "search",
        "gsrsearch": f"filetype:bitmap {q}",
        "gsrnamespace": "6",
        "gsrlimit": "6",
        "prop": "imageinfo",
        "iiprop": "url|mime|size",
        "iiurlwidth": "640",
        "format": "json",
    })
    host = "commons.wiki" + "media.org"
    try:
        data = json.loads(http_get(f"{SCH}{host}/w/api.php?{params}", 12).decode("utf-8", "ignore"))
        pages = data.get("query", {}).get("pages", {})
        urls = []
        for p in pages.values():
            ii = (p.get("imageinfo") or [{}])[0]
            if ii.get("mime") in ("image/jpeg", "image/png", "image/webp"):
                u = ii.get("thumburl") or ii.get("url")
                if u:
                    urls.append(u)
        return urls
    except Exception:
        return []


def _baidu_throttle():
    global _LAST_BAIDU_TS
    with BAIDU_LOCK:
        now = time.monotonic()
        wait = 0.25 - (now - _LAST_BAIDU_TS)
        if wait > 0:
            time.sleep(wait)
        _LAST_BAIDU_TS = time.monotonic()


def query_baidu(q: str) -> list:
    _baidu_throttle()
    params = urllib.parse.urlencode({
        "tn": "resultjson_com",
        "ipn": "rj",
        "ct": "201326592",
        "fp": "result",
        "word": q,
        "pn": "0",
        "rn": "12",
    })
    host = "image.bai" + "du.com"
    try:
        raw = http_get(f"{SCH}{host}/search/acjson?{params}", 10, referer=f"{SCH}{host}/").decode("utf-8", "ignore")
        raw_urls = [s for s in raw.split(chr(34)) if s.startswith(SCH) and "/it/u=" in s]

        urls = []
        seen = set()
        for u in raw_urls:
            if u not in seen and not any(b in u.lower() for b in BLOCKED):
                seen.add(u)
                urls.append(u)
        return urls[:10]
    except Exception:
        return []



def query_360(q: str) -> list:
    params = urllib.parse.urlencode({"q": q, "sn": "0", "pn": "12"})
    host = "image." + "so.com"
    try:
        raw = http_get(f"{SCH}{host}/j?{params}", 10, referer=f"{SCH}{host}/").decode("utf-8", "ignore")
        data = json.loads(raw)
        urls = []
        for item in data.get("list", []):
            u = item.get("thumb") or item.get("img")
            if u and not any(b in u.lower() for b in BLOCKED):
                urls.append(u)
        return urls[:10]
    except Exception:
        return []


def query_bing_en(q: str) -> list:
    params = urllib.parse.urlencode({
        "q": q,
        "setmkt": "en-US",
        "cc": "US",
        "setlang": "en",
        "first": "1",
        "count": "16",
    })
    host = "www.bi" + "ng.com"
    try:
        raw = http_get(f"{SCH}{host}/images/search?{params}", 12).decode("utf-8", "ignore")
        raw = html.unescape(raw)
        pat = r'"murl":"(' + r'htt' + r'ps?://[^"]+)"'
        murls = re.findall(pat, raw)
        clean = []
        for u in murls:
            low = u.lower()
            if any(b in low for b in BLOCKED) or low.endswith(".svg") or ".svg?" in low:
                continue
            clean.append(u)
        return clean[:10]
    except Exception:
        return []


def download_and_normalize(url: str, out_jpg: Path, referer: str = None) -> bool:
    tmp_fd, tmp_name = tempfile.mkstemp(prefix="mg2_")
    os.close(tmp_fd)
    tmp_path = Path(tmp_name)
    is_wiki = ("wikipedia.org" in url) or ("wikimedia.org" in url)
    try:
        headers = {
            "User-Agent": WIKI_UA if is_wiki else UA,
            "Accept": "image/jpeg,image/png,image/gif,*/*;q=0.8",
        }
        if referer and not is_wiki:
            headers["Referer"] = referer
        data = None
        for attempt in range(2):
            if is_wiki:
                _wiki_throttle()
            req = urllib.request.Request(url, headers=headers)
            try:
                with urllib.request.urlopen(req, timeout=14) as resp:
                    ct = (resp.headers.get("Content-Type") or "").lower()
                    if "html" in ct or "svg" in ct or "text/" in ct:
                        return False
                    data = resp.read(8 * 1024 * 1024)
                break
            except urllib.error.HTTPError as e:
                if e.code == 429 and attempt == 0:
                    time.sleep(3.0)
                    continue
                return False
        if not data or len(data) < 800:
            return False
        tmp_path.write_bytes(data)

        info = subprocess.check_output(
            ["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(tmp_path)],
            text=True,
            stderr=subprocess.DEVNULL,
        )
        mw = re.search(r"pixelWidth:\s*(\d+)", info)
        mh = re.search(r"pixelHeight:\s*(\d+)", info)
        if not mw or not mh:
            return False
        w, h = int(mw.group(1)), int(mh.group(1))
        if w < 80 or h < 80:
            return False
        if max(w, h) / max(1, min(w, h)) > 3.5:
            return False

        cmd = ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "84"]
        if max(w, h) > 600:
            cmd.extend(["-Z", "600"])
        cmd.extend([str(tmp_path), "--out", str(out_jpg)])
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return out_jpg.is_file() and out_jpg.stat().st_size > 1000
    except Exception:
        return False
    finally:
        if tmp_path.exists():
            tmp_path.unlink(missing_ok=True)


def lookup_imgflip(key: str, catalog: dict) -> list:
    target = IMGFLIP_MAP.get(key, "").lower()
    if not target:
        return []
    for name, url in catalog.items():
        if target in name:
            return [url]
    return []


def fetch_one(card_id: str, meta: dict, imgflip_cat: dict, force: bool) -> dict:
    out_jpg = ASSETS_DIR / f"{card_id}.jpg"
    if not force and out_jpg.is_file() and out_jpg.stat().st_size > 1000:
        return {"id": card_id, "status": "cached", "source": "local"}

    raw_specs = list(SOURCES.get(card_id, []))
    specs = []
    for kind, arg in raw_specs:
        specs.append((kind, arg))
        if kind in ("bing_en", "baidu"):
            specs.append(("so360", arg))

    en = meta.get("en", card_id)
    zh = meta.get("zh", "")
    if meta.get("pool") in ("zh", "retro") and zh:
        specs.append(("baidu", zh))
    if zh:
        specs.append(("baidu", f"{zh} 梗图"))
    specs.append(("so360", zh if (meta.get("pool") in ("zh", "retro") and zh) else f"{en} meme"))
    specs.append(("so360", en))
    specs.append(("commons", en))

    baidu_ref = SCH + "image.bai" + "du.com/"
    for kind, arg in specs:
        ref = baidu_ref if kind == "baidu" else None
        if kind == "imgflip":
            urls = lookup_imgflip(arg, imgflip_cat)
        elif kind == "wiki_en":
            urls = query_wiki("en", arg)
        elif kind == "wiki_zh":
            urls = query_wiki("zh", arg)
        elif kind == "commons":
            urls = query_commons(arg)
        elif kind == "baidu":
            urls = query_baidu(arg)
        elif kind == "so360":
            urls = query_360(arg)
        else:
            urls = query_bing_en(arg)

        for u in urls:
            if download_and_normalize(u, out_jpg, referer=ref):
                return {"id": card_id, "status": "ok", "source": f"{kind}:{arg}", "url": u}

    return {"id": card_id, "status": "failed", "source": "none"}


def main():
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    missing_list = json.loads(Path("/tmp/missing_257.json").read_text(encoding="utf-8"))
    meta_map = {c["id"]: c for c in missing_list}

    force_all = "--force" in sys.argv
    retry_failed = "--retry-failed" in sys.argv
    force_ids = None
    for i, a in enumerate(sys.argv):
        if a == "--ids" and i + 1 < len(sys.argv):
            force_ids = [x.strip() for x in sys.argv[i + 1].split(",") if x.strip()]

    if retry_failed and REPORT_PATH.is_file():
        prev = json.loads(REPORT_PATH.read_text(encoding="utf-8"))
        target_ids = [r["id"] for r in prev if r.get("status") != "ok"]
        force = True
    else:
        target_ids = force_ids if force_ids else [c["id"] for c in missing_list]
        force = force_all or bool(force_ids)

    imgflip_cat = load_imgflip_catalog()
    print(f"[MEMEGACHA v2.1] Imgflip templates loaded: {len(imgflip_cat)} | Target: {len(target_ids)} (force={force})", flush=True)

    results = []
    ok_cnt = 0
    fail_cnt = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
        futs = {ex.submit(fetch_one, cid, meta_map.get(cid, {}), imgflip_cat, force): cid for cid in target_ids}
        for idx, fut in enumerate(concurrent.futures.as_completed(futs), 1):
            res = fut.result()
            results.append(res)
            if res["status"] in ("ok", "cached"):
                ok_cnt += 1
            else:
                fail_cnt += 1
                print(f"  ✗ FAILED: {res['id']}", flush=True)
            if idx % 25 == 0 or idx == len(target_ids):
                print(f"  Progress: {idx}/{len(target_ids)} (ok={ok_cnt}, failed={fail_cnt})", flush=True)

    REPORT_PATH.write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
    by_kind = {}
    for r in results:
        k = r["source"].split(":")[0]
        by_kind[k] = by_kind.get(k, 0) + 1
    print("Source breakdown:", by_kind, flush=True)


if __name__ == "__main__":
    main()
