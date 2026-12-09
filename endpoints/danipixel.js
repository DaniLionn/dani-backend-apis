module.exports = {
  "get/danipixel/timeticks": function (req, res) {


    function getTimeWithOffset(offsetHours) {
      const now = new Date();
    
      const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
      const targetTime = new Date(utcTime + (3600000 * offsetHours));
      
      return targetTime;
  }


    const date = getTimeWithOffset(-6); //recent changes where i live have made it so daylight savings is no longer a thing here
    const timeString = date.toLocaleString();
    console.log(timeString)
    const time = timeString.split(" ")[1];
    let hour = time.split(":")[0];
    const minute = time.split(":")[1];

    if (hour < 10) {
      hour = hour.split("")[1];
    }

    //found this formula thanks to this reddit post lol:
    //https://www.reddit.com/r/MinecraftCommands/comments/qy31pc/does_anyone_know_how_i_can_convert_real_time_to/

    let setTime = (hour * 1000 + (minute * 100) / 6 - 6000) % 24000;

    if (setTime < 0) {
      setTime += 24000;
    }

    res.type("text/plain");
    res.send(Math.ceil(setTime));
  }
}