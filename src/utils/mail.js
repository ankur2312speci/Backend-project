import Mailgen  from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "Default",
        product: {
            name: "Task Manager",
            link:"https://taskmanagerlink.com"
        }
    })

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent)

    const emailHtml = mailGenerator.generate(options.mailgenContent)

    //bug check 
    console.log("HOST:", process.env.MAILTRAP_SMTP_HOST); 
    console.log("PORT:", process.env.MAILTRAP_SMTP_PORT);
    console.log("USER:", process.env.MAILTRAP_SMTP_USER);
    console.log("PASS EXISTS:", !!process.env.MAILTRAP_SMTP_PASS);
    
    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail = {
        from: "mail.taskmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHtml
    }

    try{
        await transporter.sendEmail(mail)
    } catch (error) {
        console.error("Email service failed silently. Make sure that you have provided your MAILTRAP credentials in the .env file")
        console.error("Error: ", error)
    }
}

const emailVerificationMailgenContent = (username, verificationUrl) => {
    return {
        body: {
            name: username, 
            intro: "Welcome to our App; we'are excited to have you board.",
            action:{
                instructions: "To verify your email please click on the follwing button",
                button: {
                    color: "#1222f3",
                    text: "verify your email",
                    link: verificationUrl,

                },
            },
          outro: "Need Help, or have questions? Just reply to this email, we'd love to help.",
        },
    };
}

const ForgotPasswordMailgenContent = (username, passwordResetUrl) => {
    return {
        body: {
            name: username, 
            intro: "We got a request to reset the password of your account",
            action:{
                instructions: "To Reset your email please click on the follwing button",
                button: {
                    color: "#f33012",
                    text: "reset your password",
                    link: passwordResetUrl,

                },
            },
          outro: "Need Help, or have questions? Just reply to this email, we'd love to help.",
        },
    };
}

export{
    emailVerificationMailgenContent,
    ForgotPasswordMailgenContent, 
    sendEmail,
};
