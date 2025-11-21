import video from "../Pages_1/video/ai.mp4"

const LocalVideo = () => {
    return (
      <video style={{width:"600px"}} autoPlay muted loop playsInline>
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    );
  };

  export default LocalVideo;