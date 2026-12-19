import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  TextField,
  Dialog,
  IconButton,
  Divider,
  Badge,
} from '@mui/material';

// Luxury Minimal Icons
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import RoomServiceOutlinedIcon from '@mui/icons-material/RoomServiceOutlined';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// 1. STAGE 1: LUXURY TIME PORTAL TILES (NO FOOD IMAGES HERE)
const TIME_PHASES = [
  {
    id: 'morning',
    tag: 'FIRST HARVEST',
    timeSlot: '07:00 AM — 11:00 AM',
    title: 'Morning Breakfast Atelier',
    desc: 'Artisanal warm sourdough, stoneground grains, high-altitude honey & cold press botanical elixirs.',
  },
  {
    id: 'afternoon',
    tag: 'MIDDAY SERVICE',
    timeSlot: '12:30 PM — 03:30 PM',
    title: 'Luncheon Gastronomy',
    desc: 'Clay-fired handi curries, coastal griddle breads, crisp garden salads & iced mountain tonics.',
  },
  {
    id: 'night',
    tag: 'NOCTURNAL EMBERS',
    timeSlot: '07:30 PM — 11:30 PM',
    title: 'Midnight Hearth Dinner',
    desc: 'Overnight charcoal simmered dal, royal banquet platters, wood-fired cuts & restorative bedtime tisanes.',
  },
];

// CUISINE CATEGORIES
const CUISINES = [
  { id: 'punjabi', label: 'Punjabi Tandoor' },
  { id: 'indian', label: 'Indian Heritage' },
  { id: 'southindian', label: 'South Indian Coastal' },
  { id: 'western', label: 'Western Hearth' },
  { id: 'drinks', label: 'Botanical Tonics' },
  { id: 'coffee', label: 'Coffee Atelier' },
  { id: 'tea', label: 'Alpine Teas' },
];

// 2. EXPANSIVE REAL DISH DATABASE WITH HIGH-RES SMALL THUMBNAILS
const MENU_BOOK = {
  morning: {
    punjabi: [
      { id: 'm-pb-1', name: 'Amritsari Aloo Pyaaz Kulcha', price: 340, desc: 'Tandoori stoneground wheat stuffed with hand-crushed spiced potatoes, served with pindi chole & butter.', img: 'https://www.cookwithkushi.com/wp-content/uploads/2021/06/IMG_3755_.jpg' },
      { id: 'm-pb-2', name: 'Tandoori Paneer Paratha', price: 360, desc: 'Fresh malai paneer & crushed green mint in layered wheat flatbread, served with sweetened curd.', img: 'https://i0.wp.com/parveenskitchen.com/wp-content/uploads/2022/01/PSX_20220111_144046-1.jpg?resize=768%2C1024&ssl=1' },
      { id: 'm-pb-3', name: 'Gobi Adraki Paratha', price: 320, desc: 'Shredded spiced cauliflower with ginger juliennes and fresh coriander, served with white butter.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7z4yBWTQdonpCLA_RUPv8SqSq3DjRMmFN3NGS554IaLBpxBUtUDDCfOk&s=10' },
      { id: 'm-pb-4', name: 'Poori Chole Amritsari Platter', price: 380, desc: 'Crisp puffed whole wheat pooris accompanied by tea-leaf simmered chickpeas and baby pickles.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkVOtlFLi0EYAc2EZYGKxnlHAlInDsJIQlhCvpdXrzmEqk30Na7XqBFu8&s=10' },
      { id: 'm-pb-5', name: 'Methi Thepla & Desi Makhan', price: 290, desc: 'Delicate fenugreek and turmeric spiced flatbreads paired with churned alpine butter and chundo.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT4-TmYT_51-OItwJSBmhRKMh2fLmgD6w1o4D-hTAEf2piPGYF87QP_og&s=10' },
      { id: 'm-pb-6', name: 'Paneer Bhurji Pav Bowl', price: 390, desc: 'Scrambled cottage cheese tossed with vine tomatoes, cumin and chillies, served with butter pav.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQwpUrXWmQKFhqzyum9j41rdkYgG5BITvbeHfccuRdsUZnlJcJbayndYqY&s=10' },
      { id: 'm-pb-7', name: 'Tandoori Lachha Paratha with Curd', price: 280, desc: 'Multi-layered flaky oven bread sprinkled with roasted ajwain seeds, paired with spiced curd.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZC4RoL_4rnK-x5B_FkcdVczLLHKkj7otbcaj-e8FkajFXr3hz7qRjtH4l&s=10' },
      { id: 'm-pb-8', name: 'Kesar Badam Sweetened Lassi', price: 220, desc: 'Thick creamy yoghurt churned with Kashmiri saffron strands, crushed almonds, and cardamom froth.', img: 'https://www.blendwithspices.com/wp-content/uploads/2014/06/mango-saffron-lassi.jpg' },
    ],
    indian: [
      { id: 'm-in-1', name: 'Indori Steamed Poha', price: 260, desc: 'Flattened rice pearls tempered with brown mustard, roasted peanuts, fresh pomegranate & jeeravan.', img: 'https://images.slurrp.com/prod/recipe_images/transcribe/breakfast/Steamed-Poha-Recipe.webp' },
      { id: 'm-in-2', name: 'Banarasi Bedmi Puri & Rasedar Aloo', price: 310, desc: 'Lentil-stuffed crisp puris paired with slow-simmered fenugreek and plum tomato spiced potato broth.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvJpQF2LV8w3R26UqImZ3qeAFzPMGljVQlsVM90xeSUmSV_XAM3ApEMX8&s=10' },
      { id: 'm-in-3', name: 'Saffron Crisp Jalebi with Rabri', price: 280, desc: 'Freshly coiled golden spirals immersed in cardamom sugar nectar, topped with clotted rabri.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2u4CAYtyNbto7vilM0xbimOSvYc7qeZOkv9bSddUhnJb3nCoibOQ_KZ4&s=10' },
      { id: 'm-in-4', name: 'Gujarati Spiced Handvo Slice', price: 290, desc: 'Savory fermented mixed-dal cake baked with crackling sesame, mustard, and green chillies.', img: 'https://thumbs.dreamstime.com/b/selective-focus-famous-gujrati-dish-handvo-mint-chutney-tomato-sauce-spiced-lentil-cake-india-slice-tringle-cut-320023078.jpg' },
      { id: 'm-in-5', name: 'Surati Steamed Khaman Dhokla', price: 240, desc: 'Pillow-soft steamed gram flour sponge tempered with curry leaves, asafoetida & shredded coconut.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVTsNODI8kyiKaWldtEJS5uXxLSlEqJOTxZSCYPV0CZgV1Kc1h5CDkcce7&s=10' },
      { id: 'm-in-6', name: 'Moong Dal Chilla Roll', price: 320, desc: 'Protein-rich golden crepe stuffed with crumbled paneer, ginger juliennes, and fresh mint dip.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1TzUFUHr-0ELAxz-rPsfF1qS82fm_48pqPs-Md21TvcBnH88oVjA5BlHk&s=10' },
      { id: 'm-in-7', name: 'Sabudana Kaju Vada', price: 300, desc: 'Tapioca pearls, crushed roasted cashews, and rock-salt potato patties fried crisp with sweet curd.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN8GZNQAPBAnOlfUNHo1H1ojKOt2mIE1fRqKmwEDzaS6B9vq96aPC3BgLS&s=10' },
      { id: 'm-in-8', name: 'Masala Vermicelli Upma', price: 250, desc: 'Roasted wheat semolina threads cooked with vegetables, whole cashews, and fresh curry leaf ghee.', img: 'https://www.funfoodfrolic.com/wp-content/uploads/2018/06/Vermicelli-Upma-3.jpg' },
    ],
    southindian: [
      { id: 'm-si-1', name: 'Ghee Roast Paper Masala Dosa', price: 320, desc: 'Extra-thin golden rice crepe crisped with A2 cow ghee, filled with spiced potato mustard mash.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR28uJzvI6k2EdP6UZLGLeySc656Db6SkfOc3olTdOd9PqzUVy7Fh775pwO&s=10' },
      { id: 'm-si-2', name: 'Thatte Podi Idli Platter', price: 260, desc: 'Steamed thick Karnataka rice cakes doused in fiery gun-powder podi and hot melted ghee.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdOS8V9BS5V1iTbDaSj_Hh1b_z-2RsZ1S_qHF9t_sP6Gis_GJBTfdC4Kg&s=10' },
      { id: 'm-si-3', name: 'Medu Vada with Shallot Sambar', price: 240, desc: 'Crisp lentil donuts with crushed peppercorn, served with small-onion tamarind broth.', img: 'https://static.vecteezy.com/system/resources/thumbnails/071/434/580/small/gourmet-style-medu-vada-with-sambar-and-coconut-chutney-served-hot-and-deliciously-plated-photo.jpg' },
      { id: 'm-si-4', name: 'Mysore Rava Masala Dosa', price: 340, desc: 'Semolina lace-crepe smeared with spicy red garlic chutney, folded over potato filling.', img: 'https://myfoodstory.com/wp-content/uploads/2025/08/Mysore-Masala-Dosa-Recipe-3.jpg' },
      { id: 'm-si-5', name: 'Ven Pongal & Coconut Chutney', price: 280, desc: 'Creamy short-grain rice and moong dal porridge tempered with black pepper, cashews & cumin.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJdjL_Xj-UykJ-hUeZ6Auz7mIwSzCNZOD793TJd6M2Q0VZbmT5zWSljmk&s=10' },
      { id: 'm-si-6', name: 'Steamed Kanchipuram Idli', price: 270, desc: 'Fermented cakes studded with crushed dried ginger and peppercorns, steamed in banana leaves.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRcNjhl_0fttWzDQ0BFk8N2P4lg4treqn27EZFE-d5ivgbVjy9ZTtBxtwe&s=10' },
      { id: 'm-si-7', name: 'Onion Tomato Uttapam Stack', price: 310, desc: 'Thick sourdough griddle pancake topped with caramelized shallots, tomatoes & cilantro.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsnA7gqbgsFkiHMv8IXMpVLojmRMyPUhHV3bKqdRvtWy6lj4MU9LvBz88o&s=10' },
      { id: 'm-si-8', name: 'Set Dosa with Vegetable Saagu', price: 330, desc: 'Trio of cloud dosas served with fragrant Karnataka spiced vegetable coconut-poppy seed gravy.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3joycQ9btSP9W2oKRly8tzmBM6n2ajjChoJ2KB6jpZ1LKrm-tmFqa7Cjf&s=10' },
    ],
    western: [
      { id: 'm-wt-1', name: 'Hass Avocado Tartine', price: 390, desc: 'Crushed ripe avocado on toasted sourdough batard with cherry tomatoes, cold olive oil & hemp seeds.', img: 'https://confessionsofagroceryaddict.com/wp-content/uploads/2024/01/Avocado-Tartine-hero-4.jpg' },
      { id: 'm-wt-2', name: 'Buttermilk Fluffy Pancakes', price: 370, desc: 'Stacked griddle cakes layered with Canadian maple syrup, whipped butter & wild alpine berries.', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=300&q=80' },
      { id: 'm-wt-3', name: 'Vanilla Bean Brioche French Toast', price: 380, desc: 'Artisanal brioche soaked in vanilla custard, served with clotted cream and fig compote.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPGYJpaVGDgrAki6Ls0TmjOh6sxWe4Sd_DwkxXDzfH7Yx7_ypBrm-S5q4&s=10' },
      { id: 'm-wt-4', name: 'Wild Mushroom Tartlet on Toast', price: 420, desc: 'Sautéed porcini and button mushrooms in thyme cream reduction over toasted country bread.', img: 'https://www.nutmegnanny.com/wp-content/uploads/2018/03/garlic-wild-mushrooms-on-toast-4.jpg' },
      { id: 'm-wt-5', name: 'Glacial Acai & Quinoa Bowl', price: 360, desc: 'Chilled acai puree topped with toasted chia, flax seeds, shaved coconut & mountain honey.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmKiQOqX4SRsz32AC0VrlXqXw7l0snkIqmfslMIrjJjhE46CuIzrSVYDk&s=10' },
      { id: 'm-wt-6', name: 'Continental Baked Croissant Basket', price: 340, desc: 'Warm flaky French butter croissants and pain au chocolat served with wild bilberry marmalade.', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=300&q=80' },
      { id: 'm-wt-7', name: 'Oven-Baked Granola & Greek Yogurt', price: 310, desc: 'Slow-toasted oats with almonds, pecans, and dried cranberries over thick strained alpine yogurt.', img: 'https://www.halfbakedharvest.com/wp-content/uploads/2016/03/Blueberry-Muffin-Granola-Greek-Yogurt-Breakfast-Bowl-1.jpg' },
      { id: 'm-wt-8', name: 'Poached Farm Eggs Florentine', price: 430, desc: 'Soft poached organic eggs over wilted mountain spinach and buttered brioche with hollandaise.', img: 'https://dishnthekitchen.com/wp-content/uploads/2023/04/coverflorentinebenny-1460x973.jpg' },
    ],
    drinks: [
      { id: 'm-dr-1', name: 'High-Altitude Green Cleanse', price: 240, desc: 'Cold-pressed organic celery, green apple, cucumber, baby spinach, and fresh lemon extract.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1PaZmIAsU6yX6WuN7YPJ-pPG7Vs5UXsW6k4pH2CF_NO0XDrhqgK-BQo3a&s=10' },
      { id: 'm-dr-2', name: 'Pure Valencia Orange Press', price: 230, desc: 'Freshly extracted sweet orange juice with natural pulp, completely unpasteurized and chilled.', img: 'https://cdn11.bigcommerce.com/s-1ppmlheo4c/images/stencil/1280x1280/products/205/425/valencias__90388.1730233762.jpg?c=1' },
      { id: 'm-dr-3', name: 'Pink Grapefruit & Rosemary Tonic', price: 260, desc: 'Ruby grapefruit reduction topped with sparkling spring water and fresh garden rosemary.', img: 'https://images.squarespace-cdn.com/content/v1/5c6f81f08155121249a4088c/17dfcfe4-d579-4c40-a480-495fb8473e23/DSC_8036.jpg' },
      { id: 'm-dr-4', name: 'Spiced Pomegranate Cold Nectar', price: 250, desc: 'Fresh pomegranate pearls crushed with pink rock salt, roasted cumin, and fresh mint.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgVKKIbvaTmIfor8KVH8gbctNQnhXU3smXtrJtFsU9Y6IXihXJaGOy2uI&s=10' },
      { id: 'm-dr-5', name: 'Ginger Beetroot Vitality Shot', price: 180, desc: 'Concentrated tonic of organic red beetroots, spicy mountain ginger, turmeric root, and lime.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrs4bssEf4wFXraVl5xkgGe-eOeCQ-VBGbErnXLCFJwkBJkL7aLrOG0PXx&s=10' },
      { id: 'm-dr-6', name: 'Hydrating Tender Coconut Water', price: 210, desc: 'Pure fresh coconut water served in chilled glass with a touch of bruised mint leaf.', img: 'https://static.toiimg.com/thumb/msid-124780215,width-1280,height-720,imgsize-55998,resizemode-6,overlay-toi_sw,pt-32,y_pad-40/photo.jpg' },
    ],
    coffee: [
      { id: 'm-cf-1', name: 'Ethiopian Yirgacheffe V60', price: 280, desc: 'Light-roast single origin pour-over exhibiting delicate jasmine floral aromas and lemon-curd notes.', img: 'https://cdn.shopify.com/s/files/1/0371/3954/6245/files/Yirgacheffe_coffee_Beans.webp?v=1715872159' },
      { id: 'm-cf-2', name: 'Monsooned Malabar Aeropress', price: 270, desc: 'Medium-dark aged Indian beans delivering deep notes of dark cocoa and roasted tobacco.', img: 'https://artisante.in/cdn/shop/articles/cold-brew-473494_1080x.jpg?v=1663919929' },
      { id: 'm-cf-3', name: 'Velvet Flat White (Whole Oat)', price: 290, desc: 'Double ristretto espresso pulled over velvety micro-foamed alpine oat milk.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvmeFQ6A4voxZMiTNrR4WJGUA1aPH727zNv_IHO-AHxIhFP55c-4qxN4g&s=10' },
      { id: 'm-cf-4', name: 'Highland Macchiato Cortado', price: 260, desc: 'Rich double shot espresso cut equally with warm silky milk froth in a stone ceramic cup.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjw9W506B6hxU69NhAlx3ZJNrntIb2JoEV8qb3fpENnhXsWcMctLMLo9lJ&s=10' },
      { id: 'm-cf-5', name: 'Classic Cappuccino with Cinnamon', price: 280, desc: 'Equal parts dark espresso, hot steamed milk, and heavy foam dusted with Ceylon bark.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPHpDGd6NGLGDLmeXJoml-QBAFOSfn34JHwdBAwTS_X0e5V-qK54nNAdt-&s=10' },
      { id: 'm-cf-6', name: 'Single-Origin Iced Cold Brew', price: 310, desc: '16-hour slow steep mountain cold brew served over a hand-carved ice sphere.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV0YPsJPQIQ7qhgtbzTCNXs47MwHVhtVY4n1cxD8EQaFIMwMfLS87Rjow&s=10' },
    ],
    tea: [
      { id: 'm-te-1', name: 'First Flush Imperial Darjeeling', price: 260, desc: 'Delicate hand-picked spring harvest leaves yielding a pale golden amber cup with muscatel notes.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrplLfANtEPBjLxVig221MooysMjz_MtqB9DuKGOSUWm0oA857oqQfGjY&s=10' },
      { id: 'm-te-2', name: 'Assam Golden Tip Breakfast Brew', price: 240, desc: 'Full-bodied malty black tea with sweet molasses undertones, best savored with farm milk.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ36PwCZ3ShFyDCiPw15sAnD8d7fieSYfzBhgGbPn10Zw&s' },
      { id: 'm-te-3', name: 'Highland Kashmiri Kesar Kahwa', price: 290, desc: 'Green tea simmered with whole saffron threads, green cardamom, and slivered almonds.', img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80' },
      { id: 'm-te-4', name: 'Organic Japanese Sencha Green', price: 270, desc: 'Steamed delicate whole leaf green tea offering vibrant emerald color and sweet finish.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6ukeZ9sBEj4Y8Mt_p3q8broe4HC5C6C07fEMzRuA85llCAIPE4YKzld8&s=10' },
      { id: 'm-te-5', name: 'Fresh Peppermint & Lemon Verbena', price: 230, desc: 'Caffeine-free garden herb infusion with brisk aromatic notes to awaken morning senses.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9RAbzGyLd_GA31UrQiITNsdx67PukCxFkR-XfjKN2rrFY9F0LpBzQU7sv&s=10' },
      { id: 'm-te-6', name: 'Masala Saffron Tapri Chai', price: 220, desc: 'Assam dust tea boiled with fresh ginger, cloves, green cardamom, and full cream milk.', img: 'https://media.assettype.com/outlooktraveller/2025-05-20/ml1d10mw/Masala-Chai?w=640' },
    ],
  },

  afternoon: {
    punjabi: [
      { id: 'a-pb-1', name: 'Paneer Tikka Lababdar', price: 480, desc: 'Charcoal-grilled paneer steeped in a satin cashew, melon seed & roasted tomato gravy.', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=300&q=80' },
      { id: 'a-pb-2', name: 'Dal Makhani Bukhara', price: 430, desc: 'Overnight simmered black lentils cooked with butter, fresh tomato puree, and slow smoke.', img: 'https://sinfullyspicy.com/wp-content/uploads/2022/06/2-5.jpg' },
      { id: 'a-pb-3', name: 'Tandoori Malai Soya Chaap', price: 410, desc: 'Soy protein marinated in crushed green cardamom, cream cheese, and baked in clay tandoor.', img: 'https://t3.ftcdn.net/jpg/05/24/42/50/360_F_524425095_oShvwJyV1p14ws4WqVkuufR8PioMc5QZ.jpg' },
      { id: 'a-pb-4', name: 'Kadhai Paneer Kalan', price: 460, desc: 'Cottage cheese wok-tossed with crushed Tellicherry coriander seeds and bell peppers.', img: 'https://cdn-cnflbf.nitrocdn.com/lhdTSfSMkhLxplVQvbfzPisqaYJdXwwx/assets/images/optimized/rev-aafd93d/www.mymasalabox.in/wp-content/uploads/2021/01/kadhai-paneer-2.jpg' },
      { id: 'a-pb-5', name: 'Pindi Chole Masaledar', price: 390, desc: 'Slow-cooked kabuli chana spiced with dry mango powder and tempered green chillies.', img: 'https://i.pinimg.com/736x/e4/80/c6/e480c65483023f0b17f83cd66b42fe4e.jpg' },
      { id: 'a-pb-6', name: 'Butter Glazed Garlic Naan', price: 140, desc: 'Leavened refined wheat bread baked against hot clay walls with roasted garlic butter.', img: 'https://cdn.tasteatlas.com/images/dishes/af408c91593d4ba5b2a0fdc723e912a3.jpg?w=600' },
      { id: 'a-pb-7', name: 'Amritsari Chur Chur Naan', price: 170, desc: 'Multi-layered flaky naan stuffed with paneer and potato, crushed with white butter.', img: 'https://b.zmtcdn.com/data/pictures/chains/3/20651643/9963d3794965d31008178b143780fd6a.jpg' },
      { id: 'a-pb-8', name: 'Subz Miloni Handi', price: 420, desc: 'Seasonal greens and button mushrooms simmered in a light spinach and fenugreek gravy.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMh8hMasEZTzFId2JCfKT0WBKGpqiIXSgzTUoJie3CYpbSjXFRmQI6Eag&s=10' },
    ],
    indian: [
      { id: 'a-in-1', name: 'Royal Awadhi Subz Dum Biryani', price: 540, desc: 'Aged basmati rice sealed in a handi with winter vegetables, saffron water, and mint.', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80' },
      { id: 'a-in-2', name: 'Kashmiri Dum Aloo in Fennel Broth', price: 440, desc: 'Baby potatoes cooked in an uncurdled fennel and dry ginger infused yoghurt reduction.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI53EOHjQEzp2QNVkXAa-TuC6mofwdZRQUk6j2gPzpb9ACtMvSoZyhS9I&s=10' },
      { id: 'a-in-3', name: 'Gujarati Ringna No Olo & Rotla', price: 460, desc: 'Charcoal-roasted purple eggplant mash tempered with green garlic, served with millet rotla.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL9Jw3fpf4XyGgZXL3dhcI1ldJ7MOfwhW0TgTKU58PM7W_XLcpj_M5zqY&s=10' },
      { id: 'a-in-4', name: 'Rajasthani Gatta Curry', price: 410, desc: 'Steamed spiced gram-flour dumplings simmered in a tangy spiced yoghurt gravy.', img: 'https://i0.wp.com/petitepaprika.com/wp-content/uploads/2026/05/jain-gatte-ki-sabzi-hero.webp' },
      { id: 'a-in-5', name: 'Dal Baati Churma Thali', price: 580, desc: 'Woodfire baked wheat dumplings soaked in pure ghee with panchmel dal & jaggery churma.', img: 'https://assets.cntraveller.in/photos/64c7775e1e94724098a803da/master/w_1600%2Cc_limit/Thaali%2520and%2520more%2520.jpeg' },
      { id: 'a-in-6', name: 'Paneer Makhana Kaju Korma', price: 490, desc: 'Cottage cheese and popped lotus seeds cooked in a golden cashew and almond silk curry.', img: 'https://www.awesomecuisine.com/wp-content/uploads/2011/07/Paneer-Makhana-Curry.jpg' },
      { id: 'a-in-7', name: 'Jeera Samba Pulao with Burani Raita', price: 320, desc: 'Aromatic short-grain rice tossed in browned cumin seeds, served with garlic raita.', img: 'https://artofpalate.com/wp-content/uploads/2016/11/vegetable-biryani-recipe.jpg' },
      { id: 'a-in-8', name: 'Phulka Roti Basket (4 Pieces)', price: 120, desc: 'Soft whole-wheat flatbreads cooked over open flame and brushed with farm ghee.', img: 'https://www.spiceupthecurry.com/wp-content/uploads/2022/05/phulka-roti-recipe-1.jpg' },
    ],
    southindian: [
      { id: 'a-si-1', name: 'Malabar Coconut Vegetable Stew', price: 450, desc: 'First-press coconut milk simmered with baby carrots, green peas, and fresh ginger.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKLDwSetQemat-lGqxbW_kBPAzAU04FooXlUZQ2zKr4lXUlmnJBN0Clrk&s=10' },
      { id: 'a-si-2', name: 'Flaky Kerala Parotta (2 Pieces)', price: 160, desc: 'Multi-layered griddle flatbread beaten by hand for maximum crisp flakiness.', img: 'https://images.news18.com/ibnlive/uploads/2022/06/malabar-paratha-16561669553x2.jpg' },
      { id: 'a-si-3', name: 'Chettinad Pepper Mushroom Curry', price: 440, desc: 'Button mushrooms tossed in roasted coconut, poppy seeds, and black peppercorn.', img: 'https://holycowvegan.net/wp-content/uploads/2011/11/mushroom-chettinad-masala-south-indian-pepper-mushroom-curry.jpg' },
      { id: 'a-si-4', name: 'Traditional Bisi Bele Bath', price: 390, desc: 'Spiced Karnataka rice & dal mash cooked with shallots, tamarind, nutmeg, and ghee.', img: 'https://maayeka.com/wp-content/uploads/2019/12/bisi-bele-bhath.jpg' },
      { id: 'a-si-5', name: 'Curd Rice with Pomegranate', price: 290, desc: 'Soft mashed rice folded into chilled creamy curd, tempered with mustard & curry leaves.', img: 'https://cdn.prod.website-files.com/64931d2aee18510b47f4bb1f/65ca6181d5ded1d7f7b5b3d0_Curd-Rice-Pongal-Recipe-Cover-Image.jpg' },
      { id: 'a-si-6', name: 'Hyderabadi Mirchi Ka Salan', price: 340, desc: 'Green chillies simmered in roasted peanut, sesame seed, and dry coconut gravy.', img: 'https://kitchenflavours.net/wp-content/uploads/2017/07/DSC_0938.jpg' },
      { id: 'a-si-7', name: 'Avial Vegetable Medley', price: 380, desc: 'Garden vegetables poached in crushed cumin and coconut paste with cold coconut oil.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0YNkpAV-QtjTuqTCx_R22eKn1o8MlboMve3m9Nw_GEhm7aMzX-UM7-XwB&s=10' },
      { id: 'a-si-8', name: 'Tomato Rasam Shot with Appalam', price: 220, desc: 'Clear tangy broth of crushed country tomatoes, tamarind, and bruised pepper.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9WTX4ioHvxkNbhSY9PmrE2V1-kNTMT3MWAxS9d6bGJQ5PUjRSfJpTKPI&s=10' },
    ],
    western: [
      { id: 'a-wt-1', name: 'Wood-Fired Neapolitan Margherita', price: 580, desc: 'Sourdough crust, San Marzano tomato passata, buffalo mozzarella, and sweet basil.', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=300&q=80' },
      { id: 'a-wt-2', name: 'Truffle Porcini Fettuccine', price: 640, desc: 'Handcrafted flat egg-ribbon pasta in garlic butter emulsion with shaved porcini truffles.', img: 'https://www.sweetteaandthyme.com/wp-content/uploads/2024/02/truffle-mushroom-pasta-overhead-on-tray.jpg' },
      { id: 'a-wt-3', name: 'Wild Mushroom & Thyme Risotto', price: 620, desc: 'Aged carnaroli rice hydrated in vegetable broth with mushrooms and 24-month parmesan.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWIsWJV-IZ0UyLszA9DnXqM01nnQRO4VifBBDVdFsmJfMMuHYO0u38zANK&s=10' },
      { id: 'a-wt-4', name: 'Four-Cheese Gnocchi al Forno', price: 590, desc: 'Hand-rolled potato gnocchi baked under a crust of fontina, gorgonzola, and mozzarella.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSd5f2PFdolDoDgpdDioUMxKrOnmd5PJdbqEjqdT47NolpbPhRPJQ4zrzQ&s=10' },
      { id: 'a-wt-5', name: 'Charred Burrata & Pesto Bowl', price: 540, desc: 'Soft whole burrata over heirloom tomatoes, toasted pine nuts & herb focaccia.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2tgYrsYdqb83snxTEd4Xq7OOFKy1bWdyKHA_AJiIN2mIR2waOd06ttnc&s=10' },
      { id: 'a-wt-6', name: 'Penne all’Arrabbiata Rustica', price: 510, desc: 'Quill durum pasta tossed in fiery San Marzano tomato sauce with roasted garlic.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqjwi9e3kcxxNWAzdWbWhWbB2cqZz4vNanayPdLlz0vp32l-HIF5MQS_s&s=10' },
      { id: 'a-wt-7', name: 'Toasted Garlic Herb Ciabatta', price: 220, desc: 'Crusty bread slices brushed with crushed roasted garlic, parsley butter & provolone.', img: 'https://i0.wp.com/cookwhatmatters.com/wp-content/uploads/2025/10/Ciabatta-Garlic-Bread-Hero-Image.jpg?fit=1600%2C2000&ssl=1' },
      { id: 'a-wt-8', name: 'Classic Caesar Salad Bowl', price: 440, desc: 'Crisp romaine hearts tossed in parmesan dressing with garlic brioche croutons.', img: 'https://www.grocery.coop/wp-content/uploads/2023/06/NCG_Dennis_Becker_Classic_Caesar_Salad_715_x_477.jpg' },
    ],
    drinks: [
      { id: 'a-dr-1', name: 'Alpine Spiced Wild Berry Fizz', price: 270, desc: 'Muddled mountain raspberries, blackberries, sparkling spring water and bruised mint.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROBkuCRqsTBQz7roMde1KEt-ufUmQPOfc9aPUnRvQhsQf1EOxCESgGgxHp&s=10' },
      { id: 'a-dr-2', name: 'Smoked Jalapeno Pineapple Cooler', price: 260, desc: 'Fresh pressed pineapple juice shaken with roasted green jalapeno and pink salt.', img: 'https://i0.wp.com/aflavorjournal.com/wp-content/uploads/2022/05/Pineapple-Jalapeno-Margaritas-19-scaled.jpg?fit=2560%2C2048&ssl=1' },
      { id: 'a-dr-3', name: 'Cucumber & Lime Aqua Fresca', price: 220, desc: 'Thin-shaved cold cucumber steeped with Persian limes, cane sugar & black pepper.', img: 'https://minimalistbaker.com/wp-content/uploads/2023/03/Cucumber-Lime-Agua-Fresca-6.jpg' },
      { id: 'a-dr-4', name: 'Alfonso Mango & Mint Nectar', price: 280, desc: 'Pure Ratnagiri alfonso mango pulp with sparkling mineral water and crushed mint.', img: 'https://cdn.twistandtoast.com/uploads/2024/01/A_Mango-Mojito-Feature_1.jpg' },
      { id: 'a-dr-5', name: 'Classic Lemon Iced Tea', price: 240, desc: 'Cold brewed black tea sweetened with mountain honey and fresh lemon over ice.', img: 'https://i0.wp.com/helloteacup.com/wp-content/uploads/2025/07/lemon2.jpg?resize=700%2C700&ssl=1' },
      { id: 'a-dr-6', name: 'Salted Kokum & Cumin Cooler', price: 230, desc: 'Extract of coastal kokum fruit shaken with black rock salt and roasted cumin.', img: 'https://www.1mg.com/articles/wp-content/uploads/2026/05/26175.jpg' },
    ],
    coffee: [
      { id: 'a-cf-1', name: 'Iced Salted Caramel Shakerato', price: 320, desc: 'Double espresso pulled hot over ice, shaken with salted oat-milk caramel.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsq1_y-RwEvkqOTHhI-oqJMZCAFjGMiZWH-k_cB9arAw&s=10' },
      { id: 'a-cf-2', name: 'Cold Brew Tonic & Orange Peel', price: 310, desc: '16-hour cold steep poured over crisp Indian tonic water with expressed orange oils.', img: 'https://www.redpathsugar.com/assets/uploads/img/instructions/Orange_Cold_Brew_Coffee%20Spritzer_%20hero_web-2.jpg' },
      { id: 'a-cf-3', name: 'Affogato al Cafe Classico', price: 290, desc: 'Madagascar vanilla bean gelato drenched with a hot shot of double espresso.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNMRoUdc4WTUsFRAV_F-ksn4iR4V-dC2bKTcjivVT-pA&s=10' },
      { id: 'a-cf-4', name: 'Spanish Iced Cortado', price: 280, desc: 'Espresso combined equally with chilled condensed milk and whole milk over ice.', img: 'https://arecipeforfun.com/wp-content/uploads/2023/10/edits-iced-cortado-10.jpg' },
      { id: 'a-cf-5', name: 'Vanilla Bean Iced Latte', price: 300, desc: 'Smooth medium roast espresso shaken with real vanilla bean paste & chilled milk.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVOKPwdtMpEK6xotSq2Cv-fqMzsy3LvGXt22Q2l2VULA&s=10' },
      { id: 'a-cf-6', name: 'Nitro Cascara Cold Brew', price: 330, desc: 'Infused coffee cherry tea charged with nitrogen for natural prune sweetness.', img: 'https://www.rotasswhip.com/wp-content/uploads/2026/05/Make-Nitro-Cold-Brew-at-Home.jpg' },
    ],
    tea: [
      { id: 'a-te-1', name: 'Iced Peach & Lemongrass Tea', price: 260, desc: 'Hand-brewed Nilgiri black tea infused with natural white peach puree & lemongrass.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXjYqU7nQx3Yf90BGUqTudatqzuyoGvHQY_X0ZhDeRd0fjNyr_x8zGSwY0&s=10' },
      { id: 'a-te-2', name: 'Kashmiri Almond Saffron Kahwa', price: 290, desc: 'Slow simmered green tea with saffron threads, whole cardamom & slivered almonds.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_tvL4RjBOxQ_LnLtiz4GpnZm38waVOEf9wdpNSePATceUx5e4zF43U_A&s=10' },
      { id: 'a-te-3', name: 'Silver Needle White Tea', price: 320, desc: 'Rare sun-dried unopened tea buds from Darjeeling with a honeysuckle finish.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsJr0viuBRDoMPP7oor6CasMi1eaWw2Eg54sY0XKoGRg&s=10' },
      { id: 'a-te-4', name: 'Formosa Oolong Semi-Fermented', price: 280, desc: 'Traditional roasted oolong offering complex toasted hazelnut aroma & sweet taste.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQECMD3wa15_kf0ojDwbcxlhJGkS_YOQZ55_rAjcze3KMjZd9j3kXaoqkHk&s=10' },
      { id: 'a-te-5', name: 'Hibiscus Rose Petal Iced Tea', price: 250, desc: 'Crimson herbal infusion of wild hibiscus calyces and organic Damascus rose petals.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGBdJGJf-zGBVKuKB77en5pNp6-MYv0CjA8fmZ96Ittg&s=10' },
      { id: 'a-te-6', name: 'Ginger Cardamom Afternoon Chai', price: 220, desc: 'Assam CTC tea boiled with freshly crushed ginger, cardamom pods, and hot milk.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqtDI1IQryXOWiycRS1v6gDzF-SQN_-6e10ia9Dv9pAw&s=10' },
    ],
  },

  night: {
    punjabi: [
      { id: 'n-pb-1', name: 'Dal Bukhara (18-Hour Hearth Simmer)', price: 460, desc: 'Smoked whole black lentils cooked overnight with tomatoes, garlic & churned butter.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxj9gDzXcUevWVevfkEmMvb38XZHq8HoyLz4_YKNlws4-gOZiOa0uuqtw&s=10' },
      { id: 'n-pb-2', name: 'Paneer Angara Claypot', price: 490, desc: 'Charcoal-infused cottage cheese chunks simmered with cracked spices in a sealed vessel.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfmYICg8RN3kkWdgfHw9cXRYw1hWbGVou57aq0ATVJzg&s=10' },
      { id: 'n-pb-3', name: 'Tandoori Stuffed Mushroom Caps', price: 440, desc: 'Jumbo button mushrooms stuffed with spiced paneer, roasted cumin, baked in clay.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMZwoo_NDnBgSHuK1ynThmSbCOINeFTdxVBLVvypS3rPWYjDsIMIRywh8&s=10' },
      { id: 'n-pb-4', name: 'Methi Malai Matar Korma', price: 450, desc: 'Sweet green peas and fresh fenugreek leaves in cashew nut cream & cardamom sauce.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQneWVdooWouVbzdxNxQD_gd7Qqqsx6UhulardpMEqw_5s38LEpZ59__Q&s=10' },
      { id: 'n-pb-5', name: 'Shahi Subz Nawabi Handi', price: 470, desc: 'Winter vegetables cooked in golden gravy thickened with almonds & saffron water.', img: 'https://b.zmtcdn.com/data/dish_photos/3e5/dd39783a1ea3a4d23919934e0138d3e5.jpg' },
      { id: 'n-pb-6', name: 'Rogni Naan with Sesame Glaze', price: 160, desc: 'Leavened flatbread brushed with saffron wash, sprinkled with toasted white sesame.', img: 'https://www.chilitochoc.com/wp-content/uploads/2019/05/Roghni-Naan-edited-500x500.jpg' },
      { id: 'n-pb-7', name: 'Missi Roti with Desi Ghee', price: 130, desc: 'Gram flour & wheat bread tempered with crushed pomegranate seeds & kasuri methi.', img: 'https://cdn2.foodviva.com/static-content/food-images/north-indian-recipes/missi-roti/missi-roti.jpg' },
      { id: 'n-pb-8', name: 'Moong Dal Halwa in Pure Ghee', price: 290, desc: 'Yellow lentils slowly roasted for three hours in pure cow ghee with cardamom.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIJ255bfOLYdwF5DV_Bn07L7-2zHIPPzKIr4fFLYBeJg&s=10' },
    ],
    indian: [
      { id: 'n-in-1', name: 'Grand Sovereign Banquet Thali', price: 890, desc: 'Paneer lababdar, dal bukhara, subz korma, saffron pulao, breads, farsan & dessert.', img: 'https://content3.jdmagicbox.com/comp/ahmedabad/n2/079pxx79.xx79.201119191629.n8n2/catalogue/gwalbhog-bodakdev-ahmedabad-restaurants-8gyw056ie1.jpg' },
      { id: 'n-in-2', name: 'Awadhi Shahi Kofta Noor-Jahani', price: 510, desc: 'Delicate dry-fruit and paneer dumplings nestled in white almond cream gravy.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_2j2bYq4UjT_vkFzr5z4RlkNWDRD1E2weTcHR_hDiR4BxT-fd7pd_z6c&s=10' },
      { id: 'n-in-3', name: 'Hyderabadi Subz Nizami Handi', price: 460, desc: 'Garden vegetables braised in spinach, fresh mint, coriander, and stone spices.', img: 'https://cdn.uengage.io/uploads/23764/image-144564-1698943097.jpeg' },
      { id: 'n-in-4', name: 'Paneer Kundan Qaliya', price: 490, desc: 'Paneer cubes cooked in golden turmeric, curd, and crushed whole spice Awadhi gravy.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs96HocFIzZIXGhRMmNtgDKzLQT0bpl_d1vuYo-3M5x-6aUe1A2msWGIc&s=10' },
      { id: 'n-in-5', name: 'Saffron Moti Pulao Handi', price: 380, desc: 'Aged basmati rice cooked with saffron water and studded with fried paneer pearls.', img: 'https://www.cubesnjuliennes.com/wp-content/uploads/2018/08/easy-zafrani-pulao.jpg' },
      { id: 'n-in-6', name: 'Dal Panchmel with Garlic Tempering', price: 390, desc: 'Blend of five lentils slow-cooked and tempered with browned mountain garlic & ghee.', img: 'https://speakingaloud.in/wp-content/uploads/2019/08/Panchmel-Dal-recipe.jpg' },
      { id: 'n-in-7', name: 'Zafrani Shahi Tukda with Rabri', price: 280, desc: 'Ghee-fried brioche steeped in cardamom nectar, topped with saffron milk & vark.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzSs-M1cDdtVwbgqp2kz674Zfd0SqriuUoLuuTCSBpuuGeKQlZ2uoNimSp&s=10' },
      { id: 'n-in-8', name: 'Warqi Paratha (Layered Luxury)', price: 160, desc: 'Extremely thin laminated flaky flatbread enriched with butter, baked to crisp.', img: 'https://ribbonstopastas.com/wp-content/uploads/2018/07/IMG_1175.jpg' },
    ],
    southindian: [
      { id: 'n-si-1', name: 'Mysore Special Butter Paper Dosa', price: 360, desc: 'Wafer-thin golden crepe roasted with churned butter and spicy red garlic chutney.', img: 'https://binjalsvegkitchen.com/wp-content/uploads/2015/12/Masala-Dosa-H1-1.jpg' },
      { id: 'n-si-2', name: 'Chettinad Paneer Ghee Roast', price: 460, desc: 'Paneer cubes tossed in aromatic roasted spices, tamarind, and fresh curry leaves.', img: 'https://mytastycurry.com/wp-content/uploads/2020/03/Paneer-ghee-roast.jpg' },
      { id: 'n-si-3', name: 'Coorgi Wild Mushroom Curry', price: 430, desc: 'Highland mushrooms simmered with roasted coriander, black pepper, and dark vinegar.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuuXpDmD8d0o-y4Ae_J7gWHZxjnoabfWT9vJE4tNMtE68Q_afTstcBsILz&s=10' },
      { id: 'n-si-4', name: 'Appam Stack with Coconut Stew', price: 420, desc: 'Pair of bowl-shaped fermented rice pancakes with spongy centers and vegetable stew.', img: 'https://femina.wwmindia.com/photogallery/2025/may/food-03174652583817465261491746526793.jpg' },
      { id: 'n-si-5', name: 'Rameshwaram Ghee Sambar Rice', price: 340, desc: 'Mashed short-grain rice simmered with small shallots, tamarind, and hot A2 cow ghee.', img: 'https://images.jdmagicbox.com/justdial/icons/website/dishes/sambar_rice.jpg' },
      { id: 'n-si-6', name: 'Crisp Onion Rava Masala Dosa', price: 340, desc: 'Semolina lattice crepe crisped with chopped shallots, chillies & ginger slivers.', img: 'https://cookilicious.com/wp-content/uploads/2022/04/Onion-Ravva-Dosa-35.jpg' },
      { id: 'n-si-7', name: 'Elaneer Payasam Bowl', price: 280, desc: 'Chilled dessert of tender coconut pulp and sweet coconut milk scented with cardamom.', img: 'https://cookingfromheart.com/wp-content/uploads/2019/05/Elaneer-Payasam-4.jpg' },
      { id: 'n-si-8', name: 'Crisp Malabar Parotta Duo', price: 160, desc: 'Flaky handmade layered bread, perfectly tossed on griddle to accompany curries.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaVfSJO9uWhsiNJC1DEICvP4kIjf2YnBwUrM79DfwrGfUPSv6OuHq-z3s&s=10' },
    ],
    western: [
      { id: 'n-wt-1', name: 'Wood-Fired Portobello Steak', price: 590, desc: 'Herb-marinated giant mushroom cap grilled over pine charcoal with potato mousseline.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=300&q=80' },
      { id: 'n-wt-2', name: 'Four-Cheese White Truffle Risotto', price: 650, desc: 'Aged acquerello rice infused with fontina, gorgonzola, parmesan & winter truffles.', img: 'https://mariefoodtips.com/wp-content/uploads/2021/12/truffle-risotto-3.jpg' },
      { id: 'n-wt-3', name: 'Charred Artichoke & Ricotta Ravioli', price: 610, desc: 'Handmade pasta pillows filled with artichoke hearts in brown butter sage reduction.', img: 'https://cdn.apartmenttherapy.info/image/upload/f_auto,q_auto:eco,c_fill,g_center,w_730,h_913/k%2FEdit%2F2023-05-ravioli-artichokes-garlic-breadcrumbs%2Fravioli-artichokes-garlic-breadcrumbs-4' },
      { id: 'n-wt-4', name: 'Wood-Fired Quattro Formaggi Pizza', price: 620, desc: 'Sourdough base with mozzarella, gorgonzola, fontina, smoked scamorza, and honey.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqWi60TUrvLjJQG5R-qM80YCVwzKxcXOy8VGE7hmtekAuNLn5o7lVixYw&s=10' },
      { id: 'n-wt-5', name: 'Eggplant Parmigiana al Forno', price: 540, desc: 'Layers of roasted eggplant, San Marzano marinara, basil, and melted mozzarella.', img: 'https://www.everylastbite.com/wp-content/uploads/2025/03/Trufflefries-1-1-scaled.jpg' },
      { id: 'n-wt-6', name: 'Gourmet Truffle Parmesan Fries', price: 340, desc: 'Hand-cut russet potatoes tossed in white truffle oil, grated grana padano & parsley.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcKUUCrMRd5PV1OUyQ1RLhcEVmAOTTVVhaw53C2HssdjXAAaN0T9y0M_ht&s=10' },
      { id: 'n-wt-7', name: 'Classic Tiramisu al Mascarpone', price: 360, desc: 'Savoiardi biscuits dipped in dark espresso, layered with whipped mascarpone cream.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQofCkokyj74B3oTEXCn2oj45LgxmlW3X_sANuYdIwobnIqn-b2ROKcwrgU&s=10' },
      { id: 'n-wt-8', name: 'Belgian Dark Chocolate Fondant', price: 380, desc: 'Warm 70% chocolate cake with molten lava center, served with vanilla ice cream.', img: 'https://www.veganfoodandliving.com/wp-content/uploads/2017/05/vegan-chocolate-fondant.jpg' },
    ],
    drinks: [
      { id: 'n-dr-1', name: 'Smoked Rosemary Citrus Tonic', price: 290, desc: 'Charred rosemary sprig smoke captured over sparkling tonic and blood orange reduction.', img: 'https://www.brockmansgin.com/wp-content/uploads/2023/11/Brockmans_gin_19089_04.10.236181-min-1-scaled.jpg' },
      { id: 'n-dr-2', name: 'Nocturnal Lavender & Lime Cooler', price: 270, desc: 'Cold infusion of organic lavender buds, fresh Key lime juice, and raw cane syrup.', img: 'https://www.havocinthekitchen.com/wp-content/uploads/2025/06/Lavender-Limoncello-Gin-Cocktail-5.jpg' },
      { id: 'n-dr-3', name: 'Spiced Apple Toddy (Non-Alcoholic)', price: 260, desc: 'Warm pressed apple cider simmered with cinnamon quills, star anise, and whole cloves.', img: 'https://simplegoodnesssisters.com/cdn/shop/articles/I34A2611_3266x.jpg?v=1740518511' },
      { id: 'n-dr-4', name: 'Wild Blackberry & Thyme Spritz', price: 280, desc: 'Muddled alpine blackberries shaken with fresh garden thyme, lemon tonic, and ice.', img: 'https://charmedbycamille.com/wp-content/uploads/2022/05/CBC-April-Paloma-and-Blackberry-Spritzer-6596-scaled-1.jpg' },
      { id: 'n-dr-5', name: 'Ginger Beer & Mint Mock Mule', price: 250, desc: 'Fiery brewed ginger beer with muddled fresh mint, lime juice, and aromatic bitters.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0-1yCFzu9PmrtJg1JECaK3vqz_u5rUAN_2A9amMkyNIsVjYbpOH8Qvczm&s=10' },
      { id: 'n-dr-6', name: 'Pomegranate & Rose Twilight Elixir', price: 270, desc: 'Pure pomegranate juice perfumed with organic rose water and chilled sparkling water.', img: 'https://clubmagichour.com/cdn/shop/files/DSC_3800.jpg?v=1775603088&width=2000' },
    ],
    coffee: [
      { id: 'n-cf-1', name: 'Swiss Water Decaf Velvet Latte', price: 290, desc: '100% chemical-free decaffeinated espresso with micro-foamed oat milk & nutmeg.', img: 'https://thecoffeecollaborative.com/cdn/shop/products/Lifestyle-Square_0015_RN9A0092_9081103e-eee0-4e36-926d-a063e4e689bb_1200x1200.jpg?v=1658500206' },
      { id: 'n-cf-2', name: 'Night Decaf Espresso Macchiato', price: 260, desc: 'Double shot of decaf espresso stained with dense warm milk foam.', img: 'https://i0.wp.com/pediaa.com/wp-content/uploads/2021/03/Difference-Between-Macchiato-and-Piccolo_1.jpg?fit=1024%2C680&ssl=1' },
      { id: 'n-cf-3', name: 'Dark Chocolate Mocha Cortado', price: 310, desc: 'Double espresso blended with 70% dark Belgian cocoa ganache and velvety milk.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO9ZjUCXy41i1mzPANz5x1iDGCnZmXq2XXuaDdYVyxfjPgAe1Av2tPXvU&s=10' },
      { id: 'n-cf-4', name: 'Madagascar Vanilla Affogato', price: 290, desc: 'Warm shot of freshly pulled dark espresso poured table-side over vanilla gelato.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJDw3aIDCSFBUITn3yM3x3exQL28iGOrEAV59CxAGOoxWOsWMUmM6xeyQ&s=10' },
      { id: 'n-cf-5', name: 'Cardamom Scented Turkish Kahve', price: 280, desc: 'Finely ground beans slowly simmered in copper cezve with green cardamom.', img: 'https://gograndbazaar.com/cdn/shop/files/nuri-toplar-cardamom-turkish-coffee-250g-gograndbazaar2.jpg?v=1763648435&width=1500' },
      { id: 'n-cf-6', name: 'Iced Decaf Shakerato', price: 300, desc: 'Decaffeinated espresso vigorously shaken with crushed ice and Madagascar vanilla.', img: 'https://cdn.shopify.com/s/files/1/0838/4525/files/How_to_Customize_Your_Decaf_Cold_Brew_1024x1024.jpg?v=1781941648' },
    ],
    tea: [
      { id: 'n-te-1', name: 'Alpine Chamomile & Lavender Tisane', price: 250, desc: 'Dried golden chamomile flower heads with lavender blossoms for restorative rest.', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyzyIV-QIho_Vt0eBnh8Wcxj21trxD-iPHiNRKyMtGIgxj54JUy37qy20&s=10' },
      { id: 'n-te-2', name: 'Lemongrass, Ginger & Tulsi Brew', price: 230, desc: 'Soothing holy basil leaves steeped with fresh bruised lemongrass and ginger slices.', img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80' },
      { id: 'n-te-3', name: 'Kashmiri Saffron Night Kahwa', price: 290, desc: 'Gentle green tea brewed with saffron threads, cardamom, and shredded almonds.', img: 'https://babysaffron.com/images/recipes/kahwa.jpg' },
      { id: 'n-te-4', name: 'Pure Egyptian Peppermint Leaves', price: 240, desc: 'Crushed aromatic mint leaves providing a clean, digestive, and naturally calming cup.', img: 'https://cdn.shopify.com/s/files/1/0683/7827/files/peppermynte-te-kopp_sml_1024x1024.jpg?v=1745400110' },
      { id: 'n-te-5', name: 'Rooibos Bourbon Vanilla Infusion', price: 270, desc: 'Caffeine-free red bush tea naturally scented with sweet notes of cured vanilla beans.', img: 'https://cdn11.bigcommerce.com/s-fhqsc/images/stencil/original/products/3198/20685/zesty-lemon-pyr-lifestyle__75018.1765579936.jpg?c=2' },
      { id: 'n-te-6', name: 'Warm Spiced Milk Masala Chai', price: 220, desc: 'Traditional night tea slow-boiled with green cardamom, nutmeg, ginger, and hot milk.', img: 'https://forktospoon.com/wp-content/uploads/2018/03/Instant-Pot-Spiced-Milk-Tea-Masala-Chai.jpg' },
    ],
  },
};

export default function DiningSection({ isDarkMode = true }) {
  const [selectedPhase, setSelectedPhase] = useState(null); // 'morning' | 'afternoon' | 'night'
  const [activeCuisine, setActiveCuisine] = useState('punjabi');

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('hotel_grand_tray');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('hotel_grand_tray', JSON.stringify(cart));
  }, [cart]);

  const [trayOpen, setTrayOpen] = useState(false);
  const [orderSuccessOpen, setOrderSuccessOpen] = useState(false);
  const [roomNumber, setRoomNumber] = useState('');
  const [guestName, setGuestName] = useState('');
  const [kitchenNotes, setKitchenNotes] = useState('');
  const [confirmedReceipt, setConfirmedReceipt] = useState(null);

  const currentColors = {
    canvas: isDarkMode ? '#121116' : '#201D26',
    bookPageBg: isDarkMode ? '#17141D' : '#27232E',
    border: isDarkMode ? 'rgba(139, 122, 158, 0.22)' : 'rgba(139, 122, 158, 0.35)',
    textPrimary: '#F5F3F7',
    textMuted: isDarkMode ? '#AAA3AD' : '#C2BCC7',
    goldAccent: '#C8B084',
    primaryAccent: '#8B7A9E',
    sageAccent: '#9DAF9A',
    inputBg: isDarkMode ? '#100F14' : '#1C1922',
  };

  const addToTray = (dish) => {
    setCart((prev) => {
      const existing = prev.find((x) => x.id === dish.id);
      if (existing) {
        return prev.map((x) => (x.id === dish.id ? { ...x, qty: x.qty + 1 } : x));
      }
      return [...prev, { ...dish, qty: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: x.qty + delta } : x))
        .filter((x) => x.qty > 0)
    );
  };

  const totalAmount = cart.reduce((acc, curr) => acc + curr.price * curr.qty, 0);
  const totalCount = cart.reduce((acc, curr) => acc + curr.qty, 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!roomNumber.trim() || !guestName.trim()) {
      alert('Please provide your Suite / Room Number and Guest Name.');
      return;
    }

    const receipt = {
      orderId: `KTC-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      totalPaid: `₹${totalAmount.toLocaleString('en-IN')}`,
      roomNumber,
      guestName,
      kitchenNotes: kitchenNotes.trim() || 'Standard kitchen recipe',
      timePhase: selectedPhase.toUpperCase(),
      eta: '25 - 35 Mins',
    };

    setConfirmedReceipt(receipt);
    setTrayOpen(false);
    setCart([]);
    localStorage.removeItem('hotel_grand_tray');
    setOrderSuccessOpen(true);
  };

  const activeDishList = (selectedPhase && MENU_BOOK[selectedPhase] && MENU_BOOK[selectedPhase][activeCuisine]) || [];

  return (
    <Box
      component="section"
      sx={{
        backgroundColor: currentColors.canvas,
        color: currentColors.textPrimary,
        py: { xs: 8, md: 13 },
        position: 'relative',
        minHeight: '88vh',
        transition: 'background-color 0.4s ease',
      }}
    >
      <Container maxWidth="xl">

        {/* =========================================================================
            STAGE 1: INTERACTIVE DINING HORIZONS
           ========================================================================= */}
        {!selectedPhase ? (
          <Box sx={{ animation: 'fadeIn 0.5s ease', '@keyframes fadeIn': { from: { opacity: 0 }, to: { opacity: 1 } } }}>

            {/* Editorial Monolith Header - Centered on Mobile & Left-Aligned on Desktop */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                justifyContent: 'space-between',
                alignItems: { xs: 'center', md: 'flex-end' },
                textAlign: { xs: 'center', md: 'left' },
                mb: { xs: 5, md: 7 },
                pb: 3,
                borderBottom: `1px solid ${currentColors.border}`,
                gap: { xs: 2.5, md: 2 },
              }}
            >
              <Box sx={{ width: '100%', maxWidth: 680 }}>
                {/* Top Monolith Tag */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: { xs: 'center', md: 'flex-start' },
                    gap: 1,
                    mb: 1.2
                  }}
                >
                  <AutoAwesomeIcon sx={{ fontSize: 13, color: currentColors.goldAccent }} />
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: 'monospace',
                      color: currentColors.goldAccent,
                      letterSpacing: { xs: '0.14em', sm: '0.26em' },
                      fontWeight: 700,
                      fontSize: '0.7rem'
                    }}
                  >
                    CONCIERGE TEMPORAL TELEMETRY
                  </Typography>
                </Box>

                {/* Main Headline */}
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"Playfair Display", "Cinzel", serif',
                    fontSize: { xs: '2rem', sm: '2.8rem', md: '3.6rem' },
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    lineHeight: 1.1,
                  }}
                >
                  Gastronomic Horizon
                </Typography>

                {/* User Guidance Subtitle */}
                <Typography
                  variant="body2"
                  sx={{
                    color: currentColors.sageAccent,
                    fontSize: '0.85rem',
                    mt: 1,
                    fontFamily: 'monospace',
                    textAlign: { xs: 'center', md: 'left' }
                  }}
                >
                  &bull; Select any time phase below to explore and order from the detailed kitchen menu.
                </Typography>
              </Box>

              {/* In-Suite Tray Button - Centered on Mobile */}
              <Button
                onClick={() => setTrayOpen(true)}
                startIcon={
                  <Badge badgeContent={totalCount} color="error">
                    <ShoppingBagOutlinedIcon sx={{ fontSize: 18 }} />
                  </Badge>
                }
                sx={{
                  color: currentColors.textPrimary,
                  borderBottom: `1.5px solid ${currentColors.goldAccent}`,
                  borderRadius: 0,
                  px: 1.5,
                  py: 0.8,
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  fontFamily: 'monospace',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  mx: { xs: 'auto', md: 0 },
                  '&:hover': { color: currentColors.goldAccent, backgroundColor: 'transparent' },
                }}
              >
                In-Suite Tray ({totalCount} &bull; ₹{totalAmount.toLocaleString('en-IN')})
              </Button>
            </Box>

            {/* THE CELESTIAL HOROLOGY MASTER CONSOLE */}
            <Box
              sx={{
                position: 'relative',
                borderRadius: '24px',
                backgroundColor: currentColors.bookPageBg,
                border: `1.5px solid ${currentColors.border}`,
                p: { xs: 3, sm: 5, md: 6 },
                boxShadow: '0 30px 90px rgba(0, 0, 0, 0.95), inset 0 0 100px rgba(200, 176, 132, 0.03)',
                overflow: 'hidden',
              }}
            >
              {/* Background Precision Grid Lines */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(200, 176, 132, 0.05) 1px, transparent 1px)`,
                  backgroundSize: '32px 32px',
                  opacity: 0.7,
                  pointerEvents: 'none',
                }}
              />

              {/* Top Station Status Banner */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: { xs: 4, md: 6 }, position: 'relative', zIndex: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: currentColors.sageAccent, boxShadow: `0 0 12px ${currentColors.sageAccent}` }} />
                  <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.sageAccent, fontWeight: 700, letterSpacing: '0.16em', fontSize: '0.74rem' }}>
                    CENTRAL HEARTH ONLINE &bull; 24/7 SUITE ALLOCATION
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.textMuted, fontSize: '0.7rem', display: { xs: 'none', sm: 'block' } }}>
                  LAT: 46°30' N &bull; ELEV: 1,850M
                </Typography>
              </Box>

              {/* THE 3 CHRONO-ORBIT NODES */}
              <Grid container spacing={{ xs: 3, md: 4 }} sx={{ position: 'relative', zIndex: 2, mb: 5 }}>
                {TIME_PHASES.map((phase, idx) => {
                  const chronoMeta = [
                    {
                      cycle: 'PHASE ALPHA &bull; DAWN',
                      epoch: '07:00 — 11:00 AM',
                      ambience: 'Glacier Sunlight & Oven Steam',
                      culinaryLedger: 'Stoneground Bakes & Cold Nectars',
                      pantry: 'Atelier Bakery Active',
                    },
                    {
                      cycle: 'PHASE SOLAR &bull; ZENITH',
                      epoch: '12:30 — 03:30 PM',
                      ambience: 'Terrace Radiance & Live Griddles',
                      culinaryLedger: 'Claypot Dum Handis & Mountain Broths',
                      pantry: 'Tandoor Kiln 320°C',
                    },
                    {
                      cycle: 'PHASE NOCTURNE &bull; DUSK',
                      epoch: '07:30 — 11:30 PM',
                      ambience: 'Candelabra Warmth & Charcoal Smoke',
                      culinaryLedger: '18-Hour Bukhara & Restorative Brews',
                      pantry: 'Ember Hearth Simmering',
                    },
                  ][idx];

                  return (
                    <Grid item xs={12} md={4} key={phase.id}>
                      <Box
                        onClick={() => {
                          setSelectedPhase(phase.id);
                          setActiveCuisine('punjabi');
                        }}
                        sx={{
                          cursor: 'pointer',
                          p: { xs: 3, sm: 4 },
                          borderRadius: '18px',
                          backgroundColor: 'rgba(18, 15, 24, 0.75)',
                          border: `1.5px solid ${currentColors.border}`,
                          position: 'relative',
                          overflow: 'hidden',
                          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                          backdropFilter: 'blur(8px)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          minHeight: 380,
                          '&:hover': {
                            borderColor: currentColors.goldAccent,
                            transform: 'translateY(-6px)',
                            backgroundColor: 'rgba(28, 23, 36, 0.95)',
                            boxShadow: `0 20px 45px rgba(0,0,0,0.85), 0 0 25px ${currentColors.goldAccent}25`,
                            '& .radial-ring': { transform: 'rotate(90deg)', borderColor: currentColors.goldAccent },
                            '& .action-btn': {
                              backgroundColor: currentColors.goldAccent,
                              color: '#121116',
                              borderColor: currentColors.goldAccent,
                            },
                            '& .action-arrow': {
                              transform: 'translateX(4px)',
                            },
                          },
                        }}
                      >
                        {/* Orbital Geometric Compass Ring */}
                        <Box
                          className="radial-ring"
                          sx={{
                            position: 'absolute',
                            top: -30,
                            right: -30,
                            width: 120,
                            height: 120,
                            borderRadius: '50%',
                            border: `1px dashed ${currentColors.border}`,
                            opacity: 0.25,
                            transition: 'all 0.6s ease',
                            pointerEvents: 'none',
                          }}
                        />

                        <Box>
                          {/* Top Header sathe Tap Badge */}
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Typography
                              sx={{
                                fontFamily: 'monospace',
                                color: currentColors.goldAccent,
                                fontSize: '0.68rem',
                                fontWeight: 700,
                                letterSpacing: '0.18em',
                              }}
                            >
                              {chronoMeta.cycle}
                            </Typography>

                            {/* Dhyan khenchava mate "TAP TO OPEN" Badge */}
                            {/* Dhyan khenchava mate "TAP TO OPEN" Badge - Fixed 1-Line Center */}
                            <Box
                              sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                px: 1.2,
                                py: 0.4,
                                borderRadius: '20px',
                                backgroundColor: 'rgba(200, 176, 132, 0.12)',
                                border: `1px solid ${currentColors.goldAccent}40`,
                                whiteSpace: 'nowrap',
                                flexShrink: 0,
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{
                                  fontFamily: 'monospace',
                                  color: currentColors.goldAccent,
                                  fontSize: '0.62rem',
                                  fontWeight: 700,
                                  letterSpacing: '0.08em',
                                  lineHeight: 1,
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 0.5,
                                }}
                              >
                                TAP TO OPEN &bull;
                              </Typography>
                            </Box>
                          </Box>

                          {/* Main Time Epoch */}
                          <Typography
                            sx={{
                              fontFamily: 'monospace',
                              fontSize: { xs: '1.35rem', sm: '1.6rem' },
                              fontWeight: 700,
                              color: currentColors.textPrimary,
                              letterSpacing: '0.04em',
                              mb: 0.8,
                            }}
                          >
                            {chronoMeta.epoch}
                          </Typography>

                          {/* Phase Title */}
                          <Typography
                            variant="h4"
                            sx={{
                              fontFamily: '"Playfair Display", serif',
                              fontWeight: 700,
                              fontSize: { xs: '1.3rem', sm: '1.45rem' },
                              color: currentColors.goldAccent,
                              mb: 2,
                              lineHeight: 1.2,
                            }}
                          >
                            {phase.title}
                          </Typography>

                          {/* Telemetry Specs */}
                          {/* Telemetry Specs - Fully Responsive & Aligned */}
                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 3 }}>
                            {/* Row 1: Atmosphere */}
                            <Box
                              sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', sm: 'row' }, // 👈 Nani screen ma vertically stack thase
                                justifyContent: 'space-between',
                                alignItems: { xs: 'flex-start', sm: 'flex-start' },
                                borderBottom: `1px dotted ${currentColors.border}`,
                                pb: 0.8,
                                gap: { xs: 0.3, sm: 1.5 },
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{
                                  color: currentColors.textMuted,
                                  fontSize: '0.7rem',
                                  letterSpacing: '0.08em',
                                  fontFamily: 'monospace',
                                  flexShrink: 0,
                                  fontWeight: 600,
                                }}
                              >
                                ATMOSPHERE
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  fontFamily: 'monospace',
                                  color: currentColors.textPrimary,
                                  fontSize: '0.72rem',
                                  textAlign: { xs: 'left', sm: 'right' },
                                  lineHeight: 1.4,
                                }}
                              >
                                {chronoMeta.ambience}
                              </Typography>
                            </Box>

                            {/* Row 2: Curation */}
                            <Box
                              sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', sm: 'row' },
                                justifyContent: 'space-between',
                                alignItems: { xs: 'flex-start', sm: 'flex-start' },
                                borderBottom: `1px dotted ${currentColors.border}`,
                                pb: 0.8,
                                gap: { xs: 0.3, sm: 1.5 },
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{
                                  color: currentColors.textMuted,
                                  fontSize: '0.7rem',
                                  letterSpacing: '0.08em',
                                  fontFamily: 'monospace',
                                  flexShrink: 0,
                                  fontWeight: 600,
                                }}
                              >
                                CURATION
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  fontFamily: 'monospace',
                                  color: currentColors.textPrimary,
                                  fontSize: '0.72rem',
                                  textAlign: { xs: 'left', sm: 'right' },
                                  lineHeight: 1.4,
                                }}
                              >
                                {chronoMeta.culinaryLedger}
                              </Typography>
                            </Box>

                            {/* Row 3: Hearth Rig */}
                            <Box
                              sx={{
                                display: 'flex',
                                flexDirection: { xs: 'column', sm: 'row' },
                                justifyContent: 'space-between',
                                alignItems: { xs: 'flex-start', sm: 'center' },
                                pt: 0.3,
                                gap: { xs: 0.3, sm: 1.5 },
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{
                                  color: currentColors.textMuted,
                                  fontSize: '0.7rem',
                                  letterSpacing: '0.08em',
                                  fontFamily: 'monospace',
                                  flexShrink: 0,
                                  fontWeight: 600,
                                }}
                              >
                                HEARTH RIG
                              </Typography>
                              <Typography
                                variant="caption"
                                sx={{
                                  fontFamily: 'monospace',
                                  color: currentColors.sageAccent,
                                  fontWeight: 700,
                                  fontSize: '0.72rem',
                                  textAlign: { xs: 'left', sm: 'right' },
                                }}
                              >
                                {chronoMeta.pantry}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>

                        {/* DIRECT ACTION BUTTON: CLEAR "CLICK TO OPEN MENU" CTA */}
                        <Button
                          fullWidth
                          className="action-btn"
                          endIcon={<ArrowForwardIosIcon className="action-arrow" sx={{ fontSize: '11px !important', transition: 'transform 0.2s ease' }} />}
                          sx={{
                            mt: 1,
                            py: 1,
                            borderRadius: '8px',
                            border: `1px solid ${currentColors.goldAccent}70`,
                            color: currentColors.goldAccent,
                            fontFamily: 'monospace',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            backgroundColor: 'rgba(200, 176, 132, 0.04)',
                            transition: 'all 0.25s ease',
                          }}
                        >
                          Click To Unveil Menu
                        </Button>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>

              {/* Bottom Technical Dial Ribbon */}
              <Box
                sx={{
                  pt: 3,
                  borderTop: `1px solid ${currentColors.border}`,
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 2,
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.textMuted, fontSize: '0.72rem', letterSpacing: '0.1em' }}>
                  HEATED TROLLEY DIRECT TRANSIT &bull; DEDICATED SUITE BUTLER DISPATCH
                </Typography>

                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.goldAccent, fontSize: '0.72rem', fontWeight: 700 }}>
                  SELECT ANY TIMELINE ABOVE TO REVEAL FOLIO &rarr;
                </Typography>
              </Box>

            </Box>

          </Box>
        ) : (
          /* =========================================================================
             STAGE 2: THE FINE-DINING MENU FOLIO WITH CRISP THUMBNAILS & EXPLICIT ADD BUTTON
             ========================================================================= */
          <Box sx={{ animation: 'fadeIn 0.4s ease', '@keyframes fadeIn': { from: { opacity: 0 }, to: { opacity: 1 } } }}>

            {/* Top Navigation Strip */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, pb: 2, borderBottom: `1px solid ${currentColors.border}` }}>
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={() => setSelectedPhase(null)}
                sx={{
                  color: currentColors.goldAccent,
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  fontFamily: 'monospace',
                  p: 0,
                  '&:hover': { color: currentColors.sageAccent, backgroundColor: 'transparent' },
                }}
              >
                Return To Time Volumes
              </Button>

              <Button
                onClick={() => setTrayOpen(true)}
                startIcon={
                  <Badge badgeContent={totalCount} color="error">
                    <ShoppingBagOutlinedIcon sx={{ fontSize: 18 }} />
                  </Badge>
                }
                sx={{
                  color: currentColors.textPrimary,
                  borderBottom: `1.5px solid ${currentColors.goldAccent}`,
                  borderRadius: 0,
                  px: 1,
                  py: 0.5,
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  letterSpacing: '0.08em',
                  '&:hover': { color: currentColors.goldAccent, backgroundColor: 'transparent' },
                }}
              >
                In-Suite Tray ({totalCount} &bull; ₹{totalAmount.toLocaleString('en-IN')})
              </Button>
            </Box>

            {/* Classical Section Headings Index (Cuisine Tabs) */}
            <Box
              sx={{
                display: 'flex',
                gap: { xs: 2.5, md: 4 },
                overflowX: 'auto',
                pb: 1.5,
                mb: 4,
                borderBottom: `1px solid ${currentColors.border}`,
                '&::-webkit-scrollbar': { display: 'none' },
                scrollbarWidth: 'none',
              }}
            >
              {CUISINES.map((c) => {
                const isSelected = activeCuisine === c.id;

                return (
                  <Box
                    key={c.id}
                    onClick={() => setActiveCuisine(c.id)}
                    sx={{
                      cursor: 'pointer',
                      flexShrink: 0,
                      position: 'relative',
                      pb: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Playfair Display", serif',
                        fontSize: { xs: '0.88rem', sm: '0.98rem' },
                        fontWeight: isSelected ? 700 : 400,
                        fontStyle: 'italic',
                        color: isSelected ? currentColors.goldAccent : currentColors.textMuted,
                        transition: 'color 0.25s ease',
                        '&:hover': { color: currentColors.textPrimary },
                      }}
                    >
                      {c.label}
                    </Typography>
                    {isSelected && (
                      <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 2, backgroundColor: currentColors.goldAccent }} />
                    )}
                  </Box>
                );
              })}
            </Box>

            {/* THE MASTER PHYSICAL FOLIO CONTAINER */}
            <Box
              sx={{
                backgroundColor: currentColors.bookPageBg,
                borderRadius: '8px',
                border: `1.5px solid ${currentColors.border}`,
                boxShadow: '0 25px 70px rgba(0, 0, 0, 0.85)',
                p: { xs: 3, sm: 5, md: 6 },
              }}
            >
              {/* Header Title */}
              <Box sx={{ textAlign: 'center', mb: 5 }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.goldAccent, letterSpacing: '0.24em', fontWeight: 700, fontSize: '0.72rem', display: 'block', mb: 1 }}>
                  THE LIVING RESIDENCE REPOSITORY &bull; {selectedPhase.toUpperCase()}
                </Typography>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 700,
                    fontSize: { xs: '1.9rem', sm: '2.4rem' },
                    color: currentColors.textPrimary,
                  }}
                >
                  {CUISINES.find((c) => c.id === activeCuisine)?.label}
                </Typography>
              </Box>

              {/* Two-Column Fine Dining Ledger with Small Thumbnails & Clear Add Action */}
              <Grid container spacing={{ xs: 3, md: 5 }}>
                {activeDishList.map((dish) => {
                  const inCart = cart.find((c) => c.id === dish.id);

                  return (
                    <Grid item xs={12} md={6} key={dish.id}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 2,
                          p: 1.8,
                          borderRadius: '10px',
                          border: `1px solid ${inCart ? currentColors.goldAccent : 'transparent'}`,
                          backgroundColor: inCart ? 'rgba(200, 176, 132, 0.05)' : 'transparent',
                          transition: 'all 0.25s ease',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.02)',
                          },
                        }}
                      >
                        {/* 1. Small Elegant Food Image */}
                        <Box
                          sx={{
                            width: 68,
                            height: 68,
                            borderRadius: '8px',
                            overflow: 'hidden',
                            flexShrink: 0,
                            border: `1px solid ${currentColors.border}`,
                          }}
                        >
                          <Box component="img" src={dish.img} alt={dish.name} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </Box>

                        {/* 2. Classical Title, Price & Dot Leader */}
                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                          <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 0.4 }}>
                            <Typography
                              sx={{
                                fontFamily: '"Playfair Display", serif',
                                fontWeight: 700,
                                fontSize: '0.98rem',
                                color: currentColors.textPrimary,
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {dish.name}
                            </Typography>
                            <Box sx={{ flexGrow: 1, mx: 1, borderBottom: `1px dotted ${currentColors.border}`, opacity: 0.5 }} />
                            <Typography sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.95rem', color: currentColors.goldAccent }}>
                              ₹{dish.price}
                            </Typography>
                          </Box>

                          <Typography variant="body2" sx={{ color: currentColors.textMuted, fontSize: '0.78rem', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {dish.desc}
                          </Typography>
                        </Box>

                        {/* 3. Explicit Add Button / Quantity Counter */}
                        <Box sx={{ flexShrink: 0 }}>
                          {!inCart ? (
                            <Button
                              onClick={() => addToTray(dish)}
                              startIcon={<AddIcon sx={{ fontSize: 13 }} />}
                              sx={{
                                color: currentColors.goldAccent,
                                border: `1px solid ${currentColors.goldAccent}`,
                                borderRadius: '6px',
                                px: 1.4,
                                py: 0.5,
                                fontSize: '0.68rem',
                                fontWeight: 700,
                                fontFamily: 'monospace',
                                textTransform: 'uppercase',
                                letterSpacing: '0.06em',
                                '&:hover': {
                                  backgroundColor: currentColors.goldAccent,
                                  color: '#121116',
                                },
                              }}
                            >
                              Add
                            </Button>
                          ) : (
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.4,
                                border: `1px solid ${currentColors.goldAccent}`,
                                borderRadius: '6px',
                                p: 0.3,
                                backgroundColor: currentColors.inputBg,
                              }}
                            >
                              <IconButton size="small" onClick={() => updateQuantity(dish.id, -1)} sx={{ color: currentColors.textPrimary, p: 0.4 }}>
                                <RemoveIcon sx={{ fontSize: 12 }} />
                              </IconButton>
                              <Typography sx={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.78rem', color: currentColors.goldAccent, px: 0.4 }}>
                                {inCart.qty}
                              </Typography>
                              <IconButton size="small" onClick={() => updateQuantity(dish.id, 1)} sx={{ color: currentColors.textPrimary, p: 0.4 }}>
                                <AddIcon sx={{ fontSize: 12 }} />
                              </IconButton>
                            </Box>
                          )}
                        </Box>

                      </Box>
                    </Grid>
                  );
                })}
              </Grid>

              {/* Bottom Seal */}
              <Box sx={{ mt: 6, pt: 3, borderTop: `1px solid ${currentColors.border}`, textAlign: 'center' }}>
                <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.textMuted, fontSize: '0.72rem', letterSpacing: '0.12em' }}>
                  ALL DELICACIES PREPARED FRESH &bull; COMPLIMENTARY IN-SUITE TROLLEY SERVICE
                </Typography>
              </Box>
            </Box>

          </Box>
        )}

      </Container>

      {/* =========================================================================
          FLOATING IN-SUITE TRAY DOCK
         ========================================================================= */}
      {totalCount > 0 && (
        <Box
          onClick={() => setTrayOpen(true)}
          sx={{
            position: 'fixed',
            bottom: 28,
            right: 28,
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            px: 2.5,
            py: 1.4,
            borderRadius: '50px',
            backgroundColor: currentColors.bookPageBg,
            border: `1.5px solid ${currentColors.goldAccent}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            '&:hover': { transform: 'scale(1.04)', borderColor: currentColors.sageAccent },
          }}
        >
          <Badge badgeContent={totalCount} color="error">
            <Box sx={{ p: 0.8, borderRadius: '50%', backgroundColor: currentColors.canvas, display: 'flex' }}>
              <RoomServiceOutlinedIcon sx={{ color: currentColors.goldAccent, fontSize: 22 }} />
            </Box>
          </Badge>
          <Box>
            <Typography variant="caption" sx={{ color: currentColors.textMuted, fontSize: '0.65rem', display: 'block' }}>
              ACTIVE SUITE TRAY
            </Typography>
            <Typography variant="subtitle2" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.goldAccent }}>
              ₹{totalAmount.toLocaleString('en-IN')}
            </Typography>
          </Box>
        </Box>
      )}

      {/* =========================================================================
          IN-ROOM ORDER DISPATCH MODAL (SOLID BACKGROUND)
         ========================================================================= */}
      <Dialog
        open={trayOpen}
        onClose={() => setTrayOpen(false)}
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.88)', backdropFilter: 'blur(10px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: currentColors.bookPageBg,
            color: currentColors.textPrimary,
            border: `1.5px solid ${currentColors.border}`,
            borderRadius: '16px',
            maxWidth: 480,
            width: '100%',
            p: 3.5,
            boxShadow: '0 30px 90px rgba(0,0,0,0.98)',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography variant="caption" sx={{ fontFamily: 'monospace', color: currentColors.goldAccent, letterSpacing: '0.14em' }}>
              DIRECT IN-SUITE DISPATCH
            </Typography>
            <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700 }}>
              Your Selected Delicacies
            </Typography>
          </Box>
          <IconButton onClick={() => setTrayOpen(false)} sx={{ color: currentColors.textMuted }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: currentColors.border, mb: 2 }} />

        {cart.length === 0 ? (
          <Box sx={{ py: 6, textAlign: 'center' }}>
            <RoomServiceOutlinedIcon sx={{ fontSize: 44, color: currentColors.textMuted, mb: 1.5, opacity: 0.6 }} />
            <Typography variant="subtitle1" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 600, color: currentColors.textPrimary, mb: 0.5 }}>
              Your In-Suite Tray is Empty
            </Typography>
            <Typography variant="caption" sx={{ color: currentColors.textMuted, fontSize: '0.78rem' }}>
              Select items from the physical folio pages to add them directly.
            </Typography>
          </Box>
        ) : (
          <Box component="form" onSubmit={handlePlaceOrder} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ maxHeight: 200, overflowY: 'auto', pr: 0.5, display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              {cart.map((item) => (
                <Box key={item.id} sx={{ p: 1.4, borderRadius: '8px', backgroundColor: currentColors.inputBg, border: `1px solid ${currentColors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.84rem' }}>
                      {item.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: currentColors.textMuted, fontFamily: 'monospace' }}>
                      ₹{item.price} × {item.qty} = ₹{(item.price * item.qty).toLocaleString('en-IN')}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, -1)} sx={{ color: currentColors.textMuted }}>
                      <RemoveIcon sx={{ fontSize: 13 }} />
                    </IconButton>
                    <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, px: 0.5 }}>
                      {item.qty}
                    </Typography>
                    <IconButton size="small" onClick={() => updateQuantity(item.id, 1)} sx={{ color: currentColors.textMuted }}>
                      <AddIcon sx={{ fontSize: 13 }} />
                    </IconButton>
                  </Box>
                </Box>
              ))}
            </Box>

            <Divider sx={{ borderColor: currentColors.border }} />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Suite / Room No."
                  size="small"
                  required
                  placeholder="e.g. 302"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': { backgroundColor: currentColors.inputBg, borderRadius: '8px', '& fieldset': { borderColor: currentColors.border } },
                    '& .MuiInputBase-input': { color: `${currentColors.textPrimary} !important`, fontSize: '0.85rem' },
                    '& .MuiInputLabel-root': { color: currentColors.textMuted, fontSize: '0.85rem' },
                  }}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Guest Primary Name"
                  size="small"
                  required
                  placeholder="e.g. Maharshi Dave"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': { backgroundColor: currentColors.inputBg, borderRadius: '8px', '& fieldset': { borderColor: currentColors.border } },
                    '& .MuiInputBase-input': { color: `${currentColors.textPrimary} !important`, fontSize: '0.85rem' },
                    '& .MuiInputLabel-root': { color: currentColors.textMuted, fontSize: '0.85rem' },
                  }}
                />
              </Grid>
            </Grid>

            <TextField
              label="Chef Special Instructions"
              size="small"
              placeholder="e.g. Extra spicy, warm plates, less oil"
              value={kitchenNotes}
              onChange={(e) => setKitchenNotes(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': { backgroundColor: currentColors.inputBg, borderRadius: '8px', '& fieldset': { borderColor: currentColors.border } },
                '& .MuiInputBase-input': { color: `${currentColors.textPrimary} !important`, fontSize: '0.85rem' },
                '& .MuiInputLabel-root': { color: currentColors.textMuted, fontSize: '0.85rem' },
              }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 0.5 }}>
              <Typography variant="body2" sx={{ color: currentColors.textMuted }}>Total Payable To Suite:</Typography>
              <Typography variant="h5" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.goldAccent }}>
                ₹{totalAmount.toLocaleString('en-IN')}
              </Typography>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                backgroundColor: currentColors.goldAccent,
                color: '#121116',
                fontWeight: 700,
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                py: 1.2,
                borderRadius: '8px',
                textTransform: 'uppercase',
                '&:hover': { backgroundColor: currentColors.sageAccent },
              }}
            >
              Dispatch In-Room Order
            </Button>
          </Box>
        )}
      </Dialog>

      {/* =========================================================================
          SUCCESS DISPATCH TOKEN MODAL
         ========================================================================= */}
      <Dialog
        open={orderSuccessOpen}
        onClose={() => setOrderSuccessOpen(false)}
        BackdropProps={{ sx: { backgroundColor: 'rgba(0, 0, 0, 0.9)', backdropFilter: 'blur(10px)' } }}
        PaperProps={{
          sx: {
            backgroundColor: currentColors.bookPageBg,
            color: currentColors.textPrimary,
            border: `1.5px solid ${currentColors.border}`,
            borderRadius: '16px',
            maxWidth: 440,
            width: '100%',
            p: 3.5,
            textAlign: 'center',
            boxShadow: '0 30px 90px rgba(0,0,0,0.98)',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Box sx={{ width: 56, height: 56, borderRadius: '50%', backgroundColor: 'rgba(200, 176, 132, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: currentColors.goldAccent, border: `1px solid ${currentColors.goldAccent}50` }}>
            <CheckCircleOutlineIcon sx={{ fontSize: 34 }} />
          </Box>
        </Box>

        <Typography variant="h5" sx={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, mb: 1 }}>
          Kitchen Token Transmitted
        </Typography>

        <Typography variant="body2" sx={{ color: currentColors.textMuted, fontSize: '0.84rem', mb: 2.5 }}>
          Your order has been recorded into our kitchen ledger and is being prepared for immediate suite trolley dispatch.
        </Typography>

        {confirmedReceipt && (
          <Box sx={{ p: 2, borderRadius: '8px', backgroundColor: currentColors.inputBg, border: `1px solid ${currentColors.border}`, mb: 3, textAlign: 'left' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: currentColors.textMuted }}>KITCHEN PASS TOKEN</Typography>
              <Typography variant="caption" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.goldAccent }}>
                {confirmedReceipt.orderId}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 0.3 }}>
              <strong>Destination:</strong> Suite {confirmedReceipt.roomNumber} ({confirmedReceipt.guestName})
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.82rem', mb: 0.3 }}>
              <strong>Phase:</strong> {confirmedReceipt.timePhase} &bull; ETA: {confirmedReceipt.eta}
            </Typography>
            <Typography variant="body2" sx={{ fontSize: '0.82rem' }}>
              <strong>Dishes:</strong> {confirmedReceipt.items.length} Items Selected
            </Typography>
            <Divider sx={{ borderColor: currentColors.border, my: 1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{ fontWeight: 700 }}>Total Billed</Typography>
              <Typography variant="subtitle1" sx={{ fontFamily: 'monospace', fontWeight: 700, color: currentColors.goldAccent }}>
                {confirmedReceipt.totalPaid}
              </Typography>
            </Box>
          </Box>
        )}

        <Button
          fullWidth
          variant="contained"
          onClick={() => setOrderSuccessOpen(false)}
          sx={{
            backgroundColor: currentColors.goldAccent,
            color: '#121116',
            fontWeight: 700,
            py: 1.1,
            borderRadius: '8px',
            textTransform: 'uppercase',
            '&:hover': { backgroundColor: currentColors.sageAccent },
          }}
        >
          Acknowledge Order
        </Button>
      </Dialog>

    </Box>
  );
}