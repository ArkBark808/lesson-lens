{
'2-0':{label:'BotFather does not reply to /newbot',detail:'Nothing comes back after you send /newbot.',fix:['Check you are chatting with the official @BotFather (blue tick).','Send /newbot again.']},
'2-1':{label:'Name is rejected',detail:'BotFather asks for the name again.',fix:['Use a short plain name, e.g. My Hermes.','Send it again.']},
'2-2':{label:'Username taken or rejected',detail:'BotFather says the username is invalid or already taken.',fix:['Make sure it ends in “bot”, e.g. my_hermes_bot.','If taken, add a number and send it again.']},
'2-3':{label:'Token message is missing',detail:'You never got the message with the token.',fix:['Scroll up in the BotFather chat; the token is in its last long reply.','Still missing: send /mybots, pick your bot, then API Token.']},
'2-4':{label:'No number comes back',detail:'@userinfobot does not reply with your ID.',fix:['Check you opened @userinfobot, then send it any message.','Still nothing: send /start to it and wait a few seconds.']},
'2-5':{label:'Gateway says token missing or invalid',detail:'The setup wizard or gateway cannot accept the token.',fix:['Run hermes gateway setup again and paste the whole token at its prompt.','Never paste the token in chat.']},
'2-6':{label:'Gateway does not come back',detail:'After hermes gateway restart the bot stays offline.',fix:['Run hermes gateway status and read the last error.','Run hermes gateway setup again, then restart.']},
'2-7':{label:'Bot sends a pairing code, or nothing',detail:'Sending Hi Hermes gets a pairing code or no reply.',fix:['A pairing code means your ID is not on the allowlist: run hermes pairing approve telegram YOUR_CODE in the terminal you picked above (Orgo / Hostinger / Mac).','No reply at all: run hermes gateway status.']},
'2-8':{label:'/sethome does nothing',detail:'No confirmation after /sethome.',fix:['Check the bot answers you first (step before).','Send /sethome again in the chat you want as home.']},
'2-9':{label:'Test message gets no reply',detail:'The bot is online but silent.',fix:['Run hermes pairing list to check you are approved.','Restart the gateway and send the message again.']}
}