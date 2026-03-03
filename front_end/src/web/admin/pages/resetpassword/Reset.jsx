import React from "react";
import Leftnavi from "../../components/Leftnavi";

const ResetPassword = () => {
    return (
        <div className="dashboard-container">
            <Leftnavi />
            <div className="reset-container">
                <h2 className="reset-title">Reset Password</h2>
                <form className="reset-form">
                    <div className="reset-form-group">
                        <label className="reset-label" htmlFor="password">
                            New Password
                        </label>
                        <input
                            className="reset-input"
                            type="password"
                            id="password"
                            name="password"
                            required
                        />
                    </div>

                    <div className="reset-form-group">
                        <label className="reset-label" htmlFor="confirmPassword">
                            Confirm Password
                        </label>
                        <input
                            className="reset-input"
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            required
                        />
                    </div>

                    <button className="resetbutton" type="submit">
                        Change Password
                    </button>

                    <a href="/login" className="reset-login-link">
                        Go back to login?
                    </a>
                </form>


            </div>
        </div>

    );
};

export default ResetPassword;