import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Cake,
  CalendarDays,
  Clock3,
  Gift,
  Heart,
  Home,
  ListOrdered,
  MapPin,
  Maximize2,
  Minimize2,
  MessageCircle,
  Mic,
  MoonStar,
  Music2,
  PartyPopper,
  Sparkles,
  Star,
  TreePine,
} from 'lucide-react';
import schoolLogo from '../Public/logo/logo1.jpeg';
import christmasPhotos, {
  christmasDescriptions,
  christmasHeadlines,
  christmasTaglines,
  getChristmasPhotoUrl,
} from '../lib/christmasPhotos';
import useShuffledCarousel from '../hooks/useShuffledCarousel';

const songs = {
  'santa-claus-is-coming': {
    title: 'Santa Claus Is Coming to Town',
    lyrics: null,
  },
  'we-wish-you-a-merry-christmas': {
    title: 'We Wish You a Merry Christmas',
    lyrics: [
      'We wish you a Merry Christmas,\nWe wish you a Merry Christmas,\nWe wish you a Merry Christmas\nAnd a Happy New Year.',
      'Good tidings we bring\nto you and your kin;\nGood tidings for Christmas\nand a Happy New Year.',
      'Now bring us some figgy pudding,\nNow bring us some figgy pudding,\nNow bring us some figgy pudding,\nAnd bring it out here.',
      'Good tidings we bring\nto you and your kin;\nGood tidings for Christmas\nand a Happy New Year.',
      'We all like our figgy pudding,\nWe all like our figgy pudding,\nWe all like our figgy pudding,\nSo bring it out here.',
      'Good tidings we bring\nto you and your kin;\nGood tidings for Christmas\nand a Happy New Year.',
    ],
  },
  'deck-the-halls': {
    title: 'Deck the Halls',
    lyrics: [
      'Deck the hall with boughs of holly,\nFa la la la la, la la la la.\n’Tis the season to be jolly,\nFa la la la la, la la la la.\nDon we now our gay apparel,\nFa la la, la la la, la la la.\nTroll the ancient Yuletide carol,\nFa la la la la, la la la la.',
      'See the blazing Yule before us,\nFa la la la la, la la la la.\nStrike the harp and join the chorus,\nFa la la la la, la la la la.\nFollow me in merry measure,\nFa la la, la la la, la la la.\nWhile I tell of Yuletide treasure,\nFa la la la la, la la la la.',
      'Fast away the old year passes,\nFa la la la la, la la la la.\nHail the new, ye lads and lasses,\nFa la la la la, la la la la.\nSing we joyous, all together,\nFa la la, la la la, la la la.\nHeedless of the wind and weather,\nFa la la la la, la la la la.',
    ],
  },
  'jingle-bells': {
    title: 'Jingle Bells',
    lyrics: [
      'Dashing through the snow,\nin a one-horse open sleigh,\nO’er the fields we go,\nlaughing all the way.\nBells on bobtails ring,\nmaking spirits bright,\nWhat fun it is to ride and sing\na sleighing song tonight!',
      'Jingle bells, jingle bells,\njingle all the way!\nOh, what fun it is to ride\nin a one-horse open sleigh.',
      'A day or two ago,\nI thought I’d take a ride,\nAnd soon Miss Fanny Bright\nwas seated by my side.\nThe horse was lean and lank,\nmisfortune seemed his lot,\nHe got into a drifted bank,\nand then we got upsot.',
      'Jingle bells, jingle bells,\njingle all the way!\nOh, what fun it is to ride\nin a one-horse open sleigh.',
      'A day or two ago,\nthe story I must tell,\nI went out on the snow,\nand on my back I fell.\nA gent was riding by\nin a one-horse open sleigh;\nhe laughed as there I sprawling lie,\nbut quickly drove away.',
      'Jingle bells, jingle bells,\njingle all the way!\nOh, what fun it is to ride\nin a one-horse open sleigh.',
      'Now the ground is white,\ngo it while you’re young;\ntake the girls tonight\nand sing this sleighing song.\nJust get a bob-tailed bay,\ntwo-forty for his speed,\nthen hitch him to an open sleigh,\nand crack! you’ll take the lead.',
      'Jingle bells, jingle bells,\njingle all the way!\nOh, what fun it is to ride\nin a one-horse open sleigh.',
    ],
  },
  '12-days-of-christmas': {
    title: '12 Days of Christmas',
    lyrics: [
      'On the first day of Christmas\nmy true love sent to me\na partridge in a pear tree.',
      'On the second day of Christmas\nmy true love sent to me\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the third day of Christmas\nmy true love sent to me\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the fourth day of Christmas\nmy true love sent to me\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the fifth day of Christmas\nmy true love sent to me\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the sixth day of Christmas\nmy true love sent to me\nsix geese a-laying,\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the seventh day of Christmas\nmy true love sent to me\nseven swans a-swimming,\nsix geese a-laying,\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the eighth day of Christmas\nmy true love sent to me\neight maids a-milking,\nseven swans a-swimming,\nsix geese a-laying,\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the ninth day of Christmas\nmy true love sent to me\nnine ladies dancing,\neight maids a-milking,\nseven swans a-swimming,\nsix geese a-laying,\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the tenth day of Christmas\nmy true love sent to me\nten lords a-leaping,\nnine ladies dancing,\neight maids a-milking,\nseven swans a-swimming,\nsix geese a-laying,\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the eleventh day of Christmas\nmy true love sent to me\neleven pipers piping,\nten lords a-leaping,\nnine ladies dancing,\neight maids a-milking,\nseven swans a-swimming,\nsix geese a-laying,\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
      'On the twelfth day of Christmas\nmy true love sent to me\ntwelve drummers drumming,\neleven pipers piping,\nten lords a-leaping,\nnine ladies dancing,\neight maids a-milking,\nseven swans a-swimming,\nsix geese a-laying,\nfive gold rings,\nfour calling birds,\nthree French hens,\ntwo turtle doves,\nand a partridge in a pear tree.',
    ],
  },
  'joy-to-the-world': {
    title: 'Joy to the World',
    lyrics: [
      'Joy to the world; the Lord is come;\nLet Earth receive her King;\nLet ev\'ry heart prepare him room,\nAnd heav\'n and nature sing.',
      'Joy to the Earth, the Savior reigns;\nOur mortal songs employ,\nWhile fields and floods, rocks, hills and plains,\nRepeat the sounding joy.',
      'No more let sins and sorrows grow,\nNor thorns infest the ground;\nHe comes to make his blessings flow\nFar as the curse is found.',
      'He rules the world with truth and grace,\nAnd makes the nations prove\nThe glories of his righteousness,\nAnd wonders of his love.',
    ],
  },
  'silent-night': {
    title: 'Silent Night',
    lyrics: [
      'Silent night, holy night,\nAll is calm, all is bright\nRound yon virgin mother and child!\nHoly Infant so tender and mild,\nSleep in heavenly peace,\nSleep in heavenly peace.',
      'Silent night, holy night,\nDarkness flies, all is light;\nShepherds hear the angels sing,\n"Alleluia! hail the King!\nChrist the Savior is born,\nChrist the Savior is born."',
      'Silent night, holy night,\nSon of God, love\'s pure light\nRadiant beams from Thy holy face,\nWith the dawn of redeeming grace,\nJesus, Lord, at Thy birth,\nJesus, Lord, at Thy birth.',
      'Silent night, holy night,\nWondrous star, lend the light;\nWith the angels let us sing\nAlleluia to our King;\nChrist the Savior is born,\nChrist the Savior is born.',
    ],
  },
  'arabataribiti': { title: 'Arabataribiti', lyrics: null },
  'oba-ni-jesu': { title: 'Oba Ni Jesu', lyrics: null },
  'okan-mi-korin-yin': { title: "Okan Mi K'orin Yin", lyrics: null },
  'feliz-navidad': {
    title: 'Feliz Navidad',
    lyrics: null,
    sourceUrl: 'https://genius.com/Jose-feliciano-feliz-navidad-lyrics',
    sourceLabel: 'View the licensed lyrics reference',
    alternativeSlug: 'deck-the-halls',
  },
};

const serviceItems = [
  { slug: 'opening-prayer', title: 'Opening Prayer', description: 'The service begins with an opening prayer.' },
  {
    slug: 'first-bible-reading',
    title: 'First Bible Reading',
    presenter: 'Omoigberale Chloe',
    scripture: 'Isaiah 9:6',
    reading: [
      { verse: '6', text: 'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.' },
    ],
  },
  {
    slug: 'welcome-address',
    title: 'Welcome Address',
    presenter: 'Mrs Dungvwah',
    welcomeAddress: [
      'Flourish TenderCare School Christmas and End-of-Year Party 2026',
      'Good afternoon, our dear parents, wonderful children, distinguished guests and friends of Flourish TenderCare School!',
      'It gives me great joy to welcome you all to our 2026 Christmas and End-of-Year Party!',
      'First, we give God all the glory for His faithfulness throughout the year. We have watched our children learn, grow, overcome challenges and achieve beautiful milestones. What a blessing it is to see how far they have come!',
      'To our dear parents, thank you for your trust, support and partnership. We truly appreciate you.',
      'To our amazing teachers and staff, thank you for your dedication, patience and hard work.',
      "And to our adorable children, today is your day! You have worked hard, and now it's time to relax, dance, play, laugh and have lots of fun. We are so proud of you!",
      'At Flourish TenderCare School, we are committed not just to educating children but to nurturing them for greatness.',
      "So, everyone, get ready for a wonderful celebration. Let's make beautiful memories together!",
      'Once again, you are warmly welcome. Have a fantastic celebration, a Merry Christmas and a prosperous New Year in advance!',
      'God bless you all!',
    ],
  },
  { slug: 'jingle-bell-parade', title: 'Jingle Bell Parade', description: 'Adorable Entrance' },
  {
    slug: 'mass-choir-medley-1',
    title: 'Mass Choir Medley 1',
    songs: ['santa-claus-is-coming', 'we-wish-you-a-merry-christmas', 'deck-the-halls'],
  },
  {
    slug: 'second-bible-reading',
    title: 'Second Bible Reading',
    presenter: 'Shawn Olu-Johnson',
    scripture: 'Luke 2:1–14',
    reading: [
      { verse: '1', text: 'And it came to pass in those days, that there went out a decree from Caesar Augustus, that all the world should be taxed.' },
      { verse: '2', text: '(And this taxing was first made when Cyrenius was governor of Syria.)' },
      { verse: '3', text: 'And all went to be taxed, every one into his own city.' },
      { verse: '4', text: 'And Joseph also went up from Galilee, out of the city of Nazareth, into Judaea, unto the city of David, which is called Bethlehem; (because he was of the house and lineage of David:)' },
      { verse: '5', text: 'To be taxed with Mary his espoused wife, being great with child.' },
      { verse: '6', text: 'And so it was, that, while they were there, the days were accomplished that she should be delivered.' },
      { verse: '7', text: 'And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger; because there was no room for them in the inn.' },
      { verse: '8', text: 'And there were in the same country shepherds abiding in the field, keeping watch over their flock by night.' },
      { verse: '9', text: 'And, lo, the angel of the Lord came upon them, and the glory of the Lord shone round about them: and they were sore afraid.' },
      { verse: '10', text: 'And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people.' },
      { verse: '11', text: 'For unto you is born this day in the city of David a Saviour, which is Christ the Lord.' },
      { verse: '12', text: 'And this shall be a sign unto you; Ye shall find the babe wrapped in swaddling clothes, lying in a manger.' },
      { verse: '13', text: 'And suddenly there was with the angel a multitude of the heavenly host praising God, and saying,' },
      { verse: '14', text: 'Glory to God in the highest, and on earth peace, good will toward men.' },
    ],
  },
  { slug: 'hymn-1', title: 'Hymn 1', songs: ['joy-to-the-world'] },
  { slug: 'choreography-dance', title: 'Choreography Dance' },
  {
    slug: 'mass-choir-medley-2',
    title: 'Mass Choir Medley 2',
    songs: ['jingle-bells', '12-days-of-christmas'],
  },
  { slug: 'drama', title: 'Drama', description: 'The Light in Me' },
  { slug: 'hymn-2', title: 'Hymn 2', songs: ['silent-night'] },
  { slug: 'christmas-message', title: 'Christmas Message', presenter: 'School Mommy' },
  {
    slug: 'mass-choir-medley-3',
    title: 'Mass Choir Medley 3',
    songs: ['arabataribiti', 'oba-ni-jesu', 'okan-mi-korin-yin'],
  },
  { slug: 'cake-cutting', title: 'Cutting of Cake' },
  { slug: 'santa-surprise', title: 'Santa Surprise', description: 'Sharing of Gifts' },
  { slug: 'feliz-navidad', title: 'Feliz Navidad', presenter: 'All Adorables', description: 'Closing performance', songs: ['feliz-navidad'] },
  {
    slug: 'vote-of-thanks',
    title: 'Vote of Thanks',
    presenter: 'School Mummy',
    voteOfThanks: [
      'Good day, dear parents, our wonderful children, distinguished guests and friends of Flourish TenderCare School.',
      'What a beautiful and memorable celebration we have had today!',
      'On behalf of the management and staff of Flourish TenderCare School, I sincerely appreciate everyone who has made today’s celebration a success.',
      'To our adorable parents, thank you for your love, encouragement, generosity and unwavering support. Your contributions, gifts, presence and commitment mean so much to us. We do not take your partnership for granted.',
      'To our amazing staff, thank you for your dedication, hard work and commitment to making this celebration memorable for our children.',
      'And to our dear adorables, you are the reason we celebrate! Thank you for bringing so much joy, laughter and excitement to today.',
      'To everyone who contributed in one way or another, we say a big THANK YOU!',
      'As we bring today’s celebration to a close, may God bless every family represented here and replenish every hand that has given.',
      'Thank you for being part of the Flourish TenderCare family. We look forward to an even more fruitful and beautiful year together.',
      'God bless you all, and Merry Christmas!',
      'Flourish TenderCare School\nNurturing for greatness.',
    ],
  },
  { slug: 'closing-prayer', title: 'Closing Prayer / Benediction' },
];

const serviceIllustrations = {
  'opening-prayer': {
    icon: Heart,
    accentIcon: Sparkles,
    caption: 'A quiet moment to come together in prayer.',
  },
  'welcome-address': {
    icon: MessageCircle,
    accentIcon: Star,
    caption: 'A warm welcome to everyone joining the celebration.',
  },
  'jingle-bell-parade': {
    icon: PartyPopper,
    accentIcon: Music2,
    caption: 'A festive entrance to kick off the celebration.',
  },
  'choreography-dance': {
    icon: Music2,
    accentIcon: Sparkles,
    caption: 'A joyful dance performance for the school community.',
  },
  drama: {
    icon: Mic,
    accentIcon: Star,
    caption: 'A stage moment bringing The Light in Me to life.',
  },
  'christmas-message': {
    icon: BookOpen,
    accentIcon: Sparkles,
    caption: 'A special Christmas message for the school community.',
  },
  'cake-cutting': {
    icon: Cake,
    accentIcon: Star,
    caption: 'Gathering around for the Christmas cake-cutting.',
  },
  'santa-surprise': {
    icon: Gift,
    accentIcon: Sparkles,
    caption: 'A festive surprise as gifts are shared.',
  },
  'vote-of-thanks': {
    icon: Heart,
    accentIcon: Star,
    caption: 'A moment to appreciate everyone who made today special.',
  },
  'closing-prayer': {
    icon: MoonStar,
    accentIcon: Sparkles,
    caption: 'Closing the celebration with a prayer and blessing.',
  },
};

function getRoute() {
  const match = window.location.pathname.match(
    /^\/(?:chrismtmas|christmas|christmass|progra(?:mme|me))(?:\/([^/]+))?(?:\/([^/]+))?\/?$/i
  );
  if (!match) return { type: 'not-found' };
  if (!match[1]) return { type: 'order' };
  if (match[1].toLowerCase() === 'song') return { type: 'song', slug: match[2]?.toLowerCase() || '' };
  if (match[1].toLowerCase() === 'list') return { type: 'program-list' };
  if (match[2]) return { type: 'not-found' };
  return { type: 'service-item', slug: match[1].toLowerCase() };
}

function useProgrammeFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isIOSDevice = typeof navigator !== 'undefined' && (
    /iPad|iPhone|iPod/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );

  const enterFullscreen = async () => {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;

    if (isIOSDevice) {
      root.classList.add('ios-programme-immersive');
      setIsFullscreen(true);
      window.setTimeout(() => {
        window.scrollTo(0, 1);
      }, 50);
      return;
    }

    if (document.fullscreenElement) {
      setIsFullscreen(true);
      return;
    }

    const requestFullscreen = root.requestFullscreen || root.webkitRequestFullscreen;
    if (!requestFullscreen) {
      root.classList.add('mobile-programme-immersive');
      setIsFullscreen(true);
      return;
    }

    try {
      await requestFullscreen.call(root);
      root.classList.remove('mobile-programme-immersive');
    } catch {
      root.classList.add('mobile-programme-immersive');
      setIsFullscreen(true);
    }
  };

  const exitFullscreen = async () => {
    if (typeof document === 'undefined') return;

    const root = document.documentElement;

    if (isIOSDevice) {
      root.classList.remove('ios-programme-immersive');
      root.classList.remove('mobile-programme-immersive');
      setIsFullscreen(false);
      return;
    }

    root.classList.remove('ios-programme-immersive');
    root.classList.remove('mobile-programme-immersive');

    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (!document.fullscreenElement || !exit) {
      setIsFullscreen(false);
      return;
    }

    try {
      await exit.call(document);
    } catch {
      // Ignore browsers that reject the exit request.
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement)
        || document.documentElement.classList.contains('ios-programme-immersive')
        || document.documentElement.classList.contains('mobile-programme-immersive'));
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    handleFullscreenChange();

    enterFullscreen();

    const retryTimers = [100, 500, 1200].map((delay) => window.setTimeout(() => {
      if (!document.fullscreenElement && !document.documentElement.classList.contains('ios-programme-immersive')) {
        enterFullscreen();
      }
    }, delay));

    const handleFirstGesture = () => {
      enterFullscreen();
    };

    document.addEventListener('pointerdown', handleFirstGesture, { once: true });
    document.addEventListener('keydown', handleFirstGesture, { once: true });

    return () => {
      retryTimers.forEach((timer) => window.clearTimeout(timer));
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('pointerdown', handleFirstGesture);
      document.removeEventListener('keydown', handleFirstGesture);
      document.documentElement.classList.remove('ios-programme-immersive');
      document.documentElement.classList.remove('mobile-programme-immersive');
    };
  }, []);

  return { isFullscreen, enterFullscreen, exitFullscreen };
}

function ProgrammeFullscreenControl() {
  const { isFullscreen, enterFullscreen, exitFullscreen } = useProgrammeFullscreen();

  return (
    <button
      type="button"
      className="programme-fullscreen-control"
      onClick={isFullscreen ? exitFullscreen : enterFullscreen}
      aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
    >
      {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
    </button>
  );
}

function ProgramPage() {
  const route = getRoute();
  let page;

  if (route.type === 'order') {
    page = <OrderOfServicePage />;
  } else if (route.type === 'program-list') {
    page = <ProgramListPage />;
  } else if (route.type === 'song') {
    const song = songs[route.slug];
    page = song ? <SongLyricsPage song={song} /> : <NotFoundPage />;
  } else if (route.type === 'service-item') {
    const item = serviceItems.find((serviceItem) => serviceItem.slug === route.slug);
    page = item ? <ServiceItemPage item={item} /> : <NotFoundPage />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <>
      {page}
      <ProgrammeFullscreenControl />
    </>
  );
}

const christmasCarouselSlides = christmasPhotos.map((photo, index) => ({
  eyebrow: `Christmas Party · Photo ${index + 1}`,
  title: christmasHeadlines[index],
  copy: christmasTaglines[index],
  description: christmasDescriptions[index],
  image: getChristmasPhotoUrl(photo),
}));

function ChristmasCarousel() {
  const { currentIndex: activeSlide, showPrevious, showNext } = useShuffledCarousel(christmasCarouselSlides.length, 5000);

  return (
    <section className="christmas-carousel" id="christmas-home" aria-label="Christmas Party photo slideshow">
      {christmasCarouselSlides.map((carouselSlide, index) => (
        <div
          key={carouselSlide.image}
          className={`christmas-carousel-slide ${index === activeSlide ? 'active' : ''}`}
          aria-hidden={index !== activeSlide}
          style={{ backgroundImage: `url(${carouselSlide.image})` }}
        >
          <div className="christmas-carousel-shade" />
          <div className="christmas-carousel-content">
            <img className="christmas-carousel-logo" src={schoolLogo} alt="Flourish TenderCare School" />
            <p className="christmas-carousel-eyebrow">{carouselSlide.eyebrow}</p>
            <h1>{carouselSlide.title}</h1>
            <p className="christmas-carousel-copy">{carouselSlide.copy}</p>
            <p className="christmas-carousel-description">{carouselSlide.description}</p>
            <a className="christmas-carousel-cta" href="/chrismtmas/list">
              <ListOrdered size={18} />
              <span>Open Order of Programme</span>
            </a>
          </div>
        </div>
      ))}
      <button type="button" className="christmas-carousel-arrow previous" onClick={showPrevious} aria-label="Previous Christmas wish">
        <ArrowLeft size={22} />
      </button>
      <button type="button" className="christmas-carousel-arrow next" onClick={showNext} aria-label="Next Christmas wish">
        <ArrowRight size={22} />
      </button>
    </section>
  );
}

function ProgramListPage() {
  const [compactHeader, setCompactHeader] = useState(false);

  useEffect(() => {
    const pageShell = document.querySelector('.program-page-shell');
    if (!pageShell) return undefined;

    const updateHeader = () => setCompactHeader(pageShell.scrollTop > 100);
    updateHeader();
    pageShell.addEventListener('scroll', updateHeader, { passive: true });

    return () => pageShell.removeEventListener('scroll', updateHeader);
  }, []);

  return (
    <div className="page-shell program-page-shell">
      <header className="program-page-header">
        <a className="program-back-link" href="/chrismtmas" aria-label="Back to Christmas home">
          <ArrowLeft size={19} />
          <span>Home</span>
        </a>
        <span className="program-all-link">Order of Programme</span>
      </header>

      <main className="program-page-main">
        <section className={`program-detail-hero christmas-order-hero ${compactHeader ? 'compact' : ''}`}>
          <div className="program-event-branding">
            <TreePine className="program-event-tree" size={44} aria-hidden="true" />
            <img className="program-school-logo" src={schoolLogo} alt="Flourish Tendercare School logo" />
            <TreePine className="program-event-tree" size={44} aria-hidden="true" />
          </div>
          <p className="eyebrow">Flourish Tendercare School</p>
          <h1>Christmas Party</h1>
          <p>End-of-year celebration · Order of Programme</p>
          <div className="program-event-meta">
            <span><CalendarDays size={17} /> Friday, 11 December 2026</span>
            <span><Clock3 size={17} /> 12 pm</span>
            <span><MapPin size={17} /> School Premises</span>
          </div>
        </section>

        <ol className="service-order-list" id="service-order-list">
          {serviceItems.map((item, index) => (
            <li key={item.slug}>
              <a className="service-order-link" href={`/chrismtmas/${item.slug}`}>
                <span className="service-order-number">{index + 1}</span>
                <span className="service-order-copy">
                  <strong>{item.title}</strong>
                  <span>{getItemSummary(item)}</span>
                </span>
                <ArrowRight className="service-order-arrow" size={19} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </main>

      <ProgramBottomNav listActive contentHref="#service-order-list" />
    </div>
  );
}

function OrderOfServicePage() {
  return (
    <div className="page-shell program-page-shell">
      <header className="program-page-header">
        <span className="program-header-home">Christmas celebration</span>
        <span className="program-all-link">Order of Programme</span>
      </header>

      <main className="program-page-main christmas-home-main">
        <ChristmasCarousel />
      </main>

      <ProgramBottomNav homeActive listHref="/chrismtmas/list#service-order-list" contentHref="#christmas-home" />
    </div>
  );
}

function ServiceItemPage({ item }) {
  const itemNumber = serviceItems.findIndex((serviceItem) => serviceItem.slug === item.slug) + 1;
  const nextItem = serviceItems[itemNumber];

  return (
    <div className="page-shell program-page-shell">
      <header className="program-page-header">
        <a className="program-back-link" href="/chrismtmas" aria-label="Back to order of program">
          <ArrowLeft size={19} />
          <span>Go back home</span>
        </a>
        <span className="program-all-link">Order of Programme</span>
      </header>

      <main className="program-page-main">
        <section className="program-detail-hero">
          <div className="program-detail-icon" aria-hidden="true"><ListOrdered size={30} /></div>
          <p className="eyebrow">Christmas Party · Item {itemNumber} of {serviceItems.length}</p>
          <h1>{item.title}</h1>
          {item.description && <p>{item.description}</p>}
          {item.presenter && <p>By {item.presenter}</p>}
          {item.scripture && <p>{item.scripture}</p>}
        </section>

        <div id="service-content">
          {item.reading && <ScripturePassage item={item} />}

          {item.songs && item.songs.length === 1 && (
            songs[item.songs[0]].lyrics
              ? <SongLyrics song={songs[item.songs[0]]} />
              : <LyricsUnavailable song={songs[item.songs[0]]} />
          )}

          {item.songs && item.songs.length > 1 && (
            <section className="program-highlights service-song-list" aria-labelledby="service-song-title">
              <h2 id="service-song-title">Songs</h2>
              <ol>
                {item.songs.map((songSlug) => {
                  const song = songs[songSlug];
                  return (
                    <li key={songSlug}>
                      <a href={`/chrismtmas/song/${songSlug}`}>{song.title}</a>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {item.voteOfThanks && (
            <section className="program-highlights vote-of-thanks-speech" aria-label="Vote of Thanks">
              <h2>VOTE OF THANKS</h2>
              {item.voteOfThanks.slice(0, -1).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className="vote-of-thanks-signoff">
                Flourish TenderCare School
                <br />
                Nurturing for greatness.
              </p>
            </section>
          )}

          {item.welcomeAddress && (
            <section className="program-highlights welcome-address-speech" aria-label="Welcome Address">
              <h2>WELCOME ADDRESS</h2>
              {item.welcomeAddress.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 || index === item.welcomeAddress.length - 1 ? 'welcome-address-emphasis' : undefined}>
                  {paragraph}
                </p>
              ))}
            </section>
          )}

          {!item.reading && !item.songs?.length && !item.voteOfThanks && !item.welcomeAddress && <ServiceMomentIllustration item={item} />}
        </div>

        <div className="service-detail-actions">
          <a className="program-home-cta" href="/chrismtmas">
            <Home size={18} />
            <span>Back to programme home</span>
          </a>
          {nextItem && (
            <a className="program-next-link" href={`/chrismtmas/${nextItem.slug}`}>
              <span>Next: {nextItem.title}</span>
              <ArrowRight size={18} />
            </a>
          )}
        </div>
      </main>

      <ProgramBottomNav contentActive listHref="/chrismtmas/list#service-order-list" contentHref="#service-content" />
    </div>
  );
}

function ServiceMomentIllustration({ item }) {
  const illustration = serviceIllustrations[item.slug];
  if (!illustration) return null;

  const MainIcon = illustration.icon;
  const AccentIcon = illustration.accentIcon;

  return (
    <section className="service-moment-illustration" aria-label={`${item.title} illustration`}>
      <div className="service-illustration-scene" aria-hidden="true">
        <span className="service-illustration-orbit" />
        <span className="service-illustration-icon service-illustration-icon--main">
          <MainIcon size={58} strokeWidth={1.7} />
        </span>
        <span className="service-illustration-icon service-illustration-icon--accent">
          <AccentIcon size={27} strokeWidth={1.8} />
        </span>
        <span className="service-illustration-icon service-illustration-icon--star">
          <Star size={19} fill="currentColor" />
        </span>
      </div>
      <div className="service-illustration-copy">
        <strong>{item.title}</strong>
        <p>{illustration.caption}</p>
      </div>
    </section>
  );
}

function SongLyricsPage({ song }) {
  return (
    <div className="page-shell program-page-shell">
      <header className="program-page-header">
        <a className="program-back-link" href="/chrismtmas" aria-label="Go back home">
          <ArrowLeft size={19} />
          <span>Go back home</span>
        </a>
        <span className="program-all-link">Song lyrics</span>
      </header>

      <main className="program-page-main">
        <section className="program-detail-hero">
          <div className="program-detail-icon" aria-hidden="true"><Music2 size={30} /></div>
          <p className="eyebrow">Christmas Party · Song lyrics</p>
          <h1>{song.title}</h1>
        </section>

        <div id="song-content">
          {song.lyrics ? <SongLyrics song={song} /> : <LyricsUnavailable song={song} />}
        </div>

        <a className="program-home-cta" href="/chrismtmas">
          <ArrowLeft size={18} />
          <span>Back to programme home</span>
        </a>
      </main>

      <ProgramBottomNav contentActive listHref="/chrismtmas/list#service-order-list" contentHref="#song-content" />
    </div>
  );
}

function ScripturePassage({ item }) {
  return (
    <section className="program-highlights scripture-reading" aria-label={`${item.scripture} Bible passage`}>
      <h2>{item.scripture}</h2>
      <p className="scripture-version">King James Version (KJV)</p>
      <ol>
        {item.reading.map((verse) => (
          <li key={verse.verse}>
            <span className="scripture-verse-number">{verse.verse}</span>
            <span>{verse.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function SongLyrics({ song }) {
  return (
    <section className="program-highlights song-lyrics" aria-label={`Lyrics for ${song.title}`}>
      <h2>{song.title}</h2>
      {song.lyrics.map((verse, index) => <p className="song-verse" key={`${song.title}-${index}`}>{verse}</p>)}
    </section>
  );
}

function LyricsUnavailable({ song }) {
  return (
    <section className="program-highlights lyrics-unavailable">
      <h2>{song.title} · Lyrics</h2>
      <p>The full lyrics are copyright-protected. Please use the school-approved song sheet for this performance.</p>
      {song.sourceUrl && (
        <p>
          <a href={song.sourceUrl} target="_blank" rel="noreferrer">{song.sourceLabel}</a>
        </p>
      )}
      {song.alternativeSlug && (
        <p>
          <a href={`/chrismtmas/song/${song.alternativeSlug}`}>
            View the freely reusable public-domain “Deck the Halls” lyrics
          </a>
        </p>
      )}
    </section>
  );
}

function NotFoundPage() {
  return (
    <div className="page-shell program-page-shell">
      <main className="program-not-found">
        <p className="eyebrow">Christmas Party</p>
        <h1>We could not find that page</h1>
        <a className="btn btn-primary" href="/chrismtmas"><ArrowLeft size={18} /> Go back home</a>
      </main>
      <ProgramBottomNav homeActive listHref="/chrismtmas/list#service-order-list" contentHref="/chrismtmas/list#service-order-list" />
    </div>
  );
}

function getItemSummary(item) {
  if (item.presenter && item.scripture) return `By ${item.presenter} · ${item.scripture}`;
  if (item.presenter) return `By ${item.presenter}`;
  if (item.scripture) return item.scripture;
  if (item.songs) return item.songs.map((songSlug) => songs[songSlug].title).join(' · ');
  return item.description || 'View this part of the service';
}

function ProgramBottomNav({
  homeActive = false,
  listActive = false,
  contentActive = false,
  listHref = '/chrismtmas/list#service-order-list',
  contentHref = '#service-content',
}) {
  return (
    <nav className="program-bottom-nav" aria-label="Page navigation">
      <a className={homeActive ? 'active' : ''} href="/chrismtmas" aria-label="Home">
        <Home size={20} />
        <span>Home</span>
      </a>
      <a className={listActive ? 'active' : ''} href={listHref} aria-label="Programme List">
        <ListOrdered size={20} />
        <span>Program List</span>
      </a>
      <a className={contentActive ? 'active' : ''} href={contentHref} aria-label="Content">
        <Star size={20} />
        <span>Content</span>
      </a>
    </nav>
  );
}

export default ProgramPage;
