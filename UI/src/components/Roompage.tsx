import { useParams } from "react-router";
import ReactPlayer from 'react-player'
import './Roompage.css'
import { useRef,useEffect,useCallback, useState, type ReactEventHandler, type SyntheticEvent} from "react";
import { Button } from "react-bootstrap";
interface KeyboardEvent {
  key: string;
  preventDefault: ()=>void;
}
const qualitiesDummy={
    "HD":"http://72.61.229.145:9001/api/v1/download-shared-object/aHR0cDovLzEyNy4wLjAuMTo5MDAwL2JpbmdlYm94L0lkZW50aXR5LjIwMDMuMTA4MHAuQnJSaXAueDI2NC5CT0tVVE9YLllJRlkubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9TU1SRDZCUUxLREszR0QyRFoyRTglMkYyMDI1MTIxMCUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNTEyMTBUMTIzMDU2WiZYLUFtei1FeHBpcmVzPTQzMTk5JlgtQW16LVNlY3VyaXR5LVRva2VuPWV5SmhiR2NpT2lKSVV6VXhNaUlzSW5SNWNDSTZJa3BYVkNKOS5leUpoWTJObGMzTkxaWGtpT2lKTlRWSkVOa0pSVEV0RVN6TkhSREpFV2pKRk9DSXNJbVY0Y0NJNk1UYzJOVFF4TXpBMU1Dd2ljR0Z5Wlc1MElqb2liV2x1YVc5aFpHMXBiaUo5LmY4cy1EUTJwelg2Q2pJMFoxVTdmOU1mTU1CZF91WkcxMmRfZlVlbEFrRzAxVnpkaXpmVVZhSE9mNHhwYUl0MVRSMm5aLWx6Sl8xam1ZMUVraUlSWDh3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCZ2ZXJzaW9uSWQ9bnVsbCZYLUFtei1TaWduYXR1cmU9ZWIxMDQwNGQ4OGU1NDQyMjMzZDU2ZDdhN2ZkMGM2MWEzOTdhYTE3OWJhNDk3MzBiZjg4YjM1YjEwMTVjM2RlMw",
    "SD":"http://72.61.229.145:9001/api/v1/download-shared-object/aHR0cDovLzEyNy4wLjAuMTo5MDAwL2JpbmdlYm94L0lkZW50aXR5LjIwMDMuMTA4MHAuQnJSaXAueDI2NC5CT0tVVE9YLllJRlkubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9TU1SRDZCUUxLREszR0QyRFoyRTglMkYyMDI1MTIxMCUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNTEyMTBUMTIzMDU2WiZYLUFtei1FeHBpcmVzPTQzMTk5JlgtQW16LVNlY3VyaXR5LVRva2VuPWV5SmhiR2NpT2lKSVV6VXhNaUlzSW5SNWNDSTZJa3BYVkNKOS5leUpoWTJObGMzTkxaWGtpT2lKTlRWSkVOa0pSVEV0RVN6TkhSREpFV2pKRk9DSXNJbVY0Y0NJNk1UYzJOVFF4TXpBMU1Dd2ljR0Z5Wlc1MElqb2liV2x1YVc5aFpHMXBiaUo5LmY4cy1EUTJwelg2Q2pJMFoxVTdmOU1mTU1CZF91WkcxMmRfZlVlbEFrRzAxVnpkaXpmVVZhSE9mNHhwYUl0MVRSMm5aLWx6Sl8xam1ZMUVraUlSWDh3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCZ2ZXJzaW9uSWQ9bnVsbCZYLUFtei1TaWduYXR1cmU9ZWIxMDQwNGQ4OGU1NDQyMjMzZDU2ZDdhN2ZkMGM2MWEzOTdhYTE3OWJhNDk3MzBiZjg4YjM1YjEwMTVjM2RlMw",
    "FHD":"http://72.61.229.145:9001/api/v1/download-shared-object/aHR0cDovLzEyNy4wLjAuMTo5MDAwL2JpbmdlYm94L0lkZW50aXR5LjIwMDMuMTA4MHAuQnJSaXAueDI2NC5CT0tVVE9YLllJRlkubXA0P1gtQW16LUFsZ29yaXRobT1BV1M0LUhNQUMtU0hBMjU2JlgtQW16LUNyZWRlbnRpYWw9TU1SRDZCUUxLREszR0QyRFoyRTglMkYyMDI1MTIxMCUyRnVzLWVhc3QtMSUyRnMzJTJGYXdzNF9yZXF1ZXN0JlgtQW16LURhdGU9MjAyNTEyMTBUMTIzMDU2WiZYLUFtei1FeHBpcmVzPTQzMTk5JlgtQW16LVNlY3VyaXR5LVRva2VuPWV5SmhiR2NpT2lKSVV6VXhNaUlzSW5SNWNDSTZJa3BYVkNKOS5leUpoWTJObGMzTkxaWGtpT2lKTlRWSkVOa0pSVEV0RVN6TkhSREpFV2pKRk9DSXNJbVY0Y0NJNk1UYzJOVFF4TXpBMU1Dd2ljR0Z5Wlc1MElqb2liV2x1YVc5aFpHMXBiaUo5LmY4cy1EUTJwelg2Q2pJMFoxVTdmOU1mTU1CZF91WkcxMmRfZlVlbEFrRzAxVnpkaXpmVVZhSE9mNHhwYUl0MVRSMm5aLWx6Sl8xam1ZMUVraUlSWDh3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCZ2ZXJzaW9uSWQ9bnVsbCZYLUFtei1TaWduYXR1cmU9ZWIxMDQwNGQ4OGU1NDQyMjMzZDU2ZDdhN2ZkMGM2MWEzOTdhYTE3OWJhNDk3MzBiZjg4YjM1YjEwMTVjM2RlMw",

}
const Roompage =()=>{
    const { roomId } = useParams();
    const playerRef = useRef<HTMLVideoElement>(null);
    const [playing,setPlaying]=useState<boolean>(false);
    const [quality,setQuality]=useState<string>("");
    const [qualities,setQualities]=useState<{[key:string]:string}>({})
     const handlePlayPause = useCallback(() => {
        setPlaying(prev => !prev);
    }, []);

    const seekForward = useCallback(() => {
        if(playerRef === null || playerRef.current === null)
            return;
        else
            console.log(playerRef.current.currentTime)
            playerRef.current.currentTime += 10;
    },[playerRef]);

    const seekBackward = useCallback(() => {
        if(playerRef === null || playerRef.current === null)
            return;
        else
            playerRef.current.fastSeek(playerRef.current.currentTime - 10);
    },[playerRef]);

    const onTimeUpdate :ReactEventHandler =useCallback((event : SyntheticEvent<HTMLInputElement>)=>{
        // const inpTarget= event.target as HTMLInputElement;
        // if (playerRef.current) {
        //     playerRef.current.currentTime = Number.parseFloat(inpTarget.value) * playerRef.current.duration;
        console.log("update")
    },[playerRef])

    useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleKeyDown = function(event:KeyboardEvent) : any {
        event.preventDefault()
        console.log(event.key)
        switch (event.key) {
            case ' ':
                handlePlayPause();
                break;
            case 'ArrowRight':
                seekForward();
                break;
            case 'ArrowLeft':
                seekBackward();
                break;
            default:
                break;
            }
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);

    }, [handlePlayPause, seekForward, seekBackward]);

    useEffect(()=>{
        //API
        setTimeout(()=>setQualities(qualitiesDummy),1000) 
    },[])
    useEffect(()=>{
        setQuality(Object.keys(qualities)[0])
    },[qualities])

    console.log("room="+roomId)
    if(!quality)
    {
        return(<>
            <div className="spinner-border text-light w-100n d-flex mx-auto spinnerDiv" role="status">
                <span className="sr-only"></span>
            </div>
        </>)
    }
    else {
        console.log("Loaded:"+quality)
        return(
        <>
            <title>
                {"BingeBox:"+roomId}
            </title>
            <div className="player">
                <ReactPlayer ref={playerRef} onTimeUpdate={onTimeUpdate} width="100%" height="auto" pip={false} playing={playing} muted={false} controls={true} preload={"auto"} src={qualities[quality]} />
                <div className="qualities d-flex justify-content-left align-items-center">
                    <hr></hr>
                    <h2 className="p-1 textColor">Quality:</h2>
                    {Object.entries(qualities).map(([resolution, url]) => (
                        <div key={resolution} className="p-1 m-1">
                            <Button className="btn-secondary" onClick={()=>{setQuality(resolution);console.log(resolution)}}>{resolution}</Button>
                        </div>
                    ))}

                </div>
            </div>
        </>
    )
    }
}
export default Roompage;