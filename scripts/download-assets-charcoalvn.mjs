import fs from 'fs';
import path from 'path';
import https from 'https';

const baseUrl = 'https://charcoal.vn';
const imagesDest = path.join(process.cwd(), 'public', 'sites', 'charcoalvn-e11a14c3', 'root-fb3f4e2c', 'images');
const videosDest = path.join(process.cwd(), 'public', 'sites', 'charcoalvn-e11a14c3', 'root-fb3f4e2c', 'videos');

// Assets mapping: [remote relative path, local relative path]
const assets = [
  ['/admin/slidetruotanh/Slide-01_100.jpg', 'images/slide-01.jpg'],
  ['/admin/slidetruotanh/Slide-021_97.png', 'images/slide-02.png'],
  ['/admin/slidetruotanh/slide-031_83.png', 'images/slide-03.png'],
  ['/admin/slidetruotanh/Slide-05_87.jpg', 'images/slide-04.jpg'],
  ['/admin/slidetruotanh/gen-h-Slide-05-OK_86.jpg', 'images/slide-05.jpg'],
  ['/admin/sanpham/Longan_charcoal_vietnam.png', 'images/product_wood_charcoal.png'],
  ['/images/product/product_category_s1638.jpg', 'images/product_sawdust_charcoal.jpg'],
  ['/admin/sanpham/d%E1%BB%ABa%20ava.png', 'images/product_coconut_charcoal.png'],
  ['/images/product/product_category_s1640.jpg', 'images/product_binchotan_charcoal.jpg'],
  ['/admin/sanpham/Ph%C3%B4i.png', 'images/product_biomass_fuel.png'],
  ['/images/product/product_category_s1649.png', 'images/product_grill_accessories.png'],
  ['/admin/logocuahang/td_battay_2.jpg', 'images/quality_bg_fallback.jpg'],
  ['/admin/tintuc/BBQ_Briquets_407_anhtintuc.png', 'images/blog_bbq_briquets.png'],
  ['/admin/tintuc/coconut_382_anhtintuc.jpg', 'images/blog_coconut.jpg'],
  ['/admin/tintuc/Anh-Vincharcoal_425_anhtintuc.jpg', 'images/blog_vincharcoal.jpg'],
  ['/admin/tintuc/Sawdust_Hexagon_Charcoal_To_Saudi_Arabia_440.png', 'images/blog_sawdust_saudi.png'],
  ['/theme/bgfollow.jpg', 'images/social_bg.jpg'],
  ['/admin/diachicuoitrang/Logo-ABOUT-US-copy_1.png', 'images/footer_logo.png'],
  ['/admin/seowebsite/favico_1_shortcuticon.png', 'images/favicon.png'],
  ['/admin/logocuahang/z2314331950165_1bfdbd4276ee9de374a7842916f83d8a_2_anhlogo.jpg', 'images/nav_logo.jpg'],
  ['/images/korea.png', 'images/flag_korea.png'],
  ['/images/japan.png', 'images/flag_japan.png'],
  ['/images/arabic.png', 'images/flag_arabic.png'],
  ['/images/eng.png', 'images/flag_english.png'],
  ['/theme/usa.png', 'images/flag_usa_mobile.png'],
  ['/theme/arabic2.png', 'images/flag_arabic_mobile.png'],
  ['/theme/japan.png', 'images/flag_japan_mobile.png'],
  ['/theme/spanish.png', 'images/flag_spanish_mobile.png'],
  ['/theme/aboutus.mp4', 'videos/aboutus.mp4']
];

const agent = new https.Agent({
  rejectUnauthorized: false
});

function download(urlPath, localFile) {
  const fullUrl = `${baseUrl}${urlPath}`;
  const destPath = localFile.startsWith('videos/')
    ? path.join(videosDest, path.basename(localFile))
    : path.join(imagesDest, path.basename(localFile));

  return new Promise((resolve) => {
    console.log(`Downloading ${fullUrl} -> ${destPath}`);
    https.get(fullUrl, { agent }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // Handle redirect once
        const redirectUrl = res.headers.location;
        console.log(`Redirecting to ${redirectUrl}`);
        https.get(redirectUrl, { agent }, (redirectRes) => {
          if (redirectRes.statusCode !== 200) {
            console.error(`Failed to download redirect: ${redirectUrl} (Status: ${redirectRes.statusCode})`);
            resolve(false);
            return;
          }
          const fileStream = fs.createWriteStream(destPath);
          redirectRes.pipe(fileStream);
          fileStream.on('finish', () => {
            fileStream.close();
            resolve(true);
          });
        }).on('error', (err) => {
          console.error(`Error downloading redirect: ${err.message}`);
          resolve(false);
        });
        return;
      }

      if (res.statusCode !== 200) {
        console.error(`Failed to download ${fullUrl}: Status Code ${res.statusCode}`);
        resolve(false);
        return;
      }

      const fileStream = fs.createWriteStream(destPath);
      res.pipe(fileStream);
      fileStream.on('finish', () => {
        fileStream.close();
        resolve(true);
      });
    }).on('error', (err) => {
      console.error(`Error downloading ${fullUrl}: ${err.message}`);
      resolve(false);
    });
  });
}

async function run() {
  fs.mkdirSync(imagesDest, { recursive: true });
  fs.mkdirSync(videosDest, { recursive: true });

  for (const [remote, local] of assets) {
    let success = false;
    let retries = 2;
    while (!success && retries > 0) {
      success = await download(remote, local);
      if (!success) {
        console.log(`Retrying download for ${remote} (${retries} attempts left)...`);
        retries--;
      }
    }
  }
  console.log('All downloads finished.');
}

run().catch(console.error);
