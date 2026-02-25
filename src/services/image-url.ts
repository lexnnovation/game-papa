import noImage from "../assets/no-image-available.png";

const CroppedimageUrl = (url: string) => {
  if (!url) return noImage;
  const target = "media/";
  const cropSize = "crop/600/400/";
  const index = url.indexOf(target) + target.length;
  return url.slice(0, index) + cropSize + url.slice(index);
};

export default CroppedimageUrl;
