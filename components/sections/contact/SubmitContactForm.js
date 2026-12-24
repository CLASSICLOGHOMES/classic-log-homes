// /components/sections/shared/contact-form/SubmitContactForm.js
'use client';

import { useState } from 'react';
import ContactForm from './ContactForm';

const SubmitContactForm = ({
	formHeading,
	formNote,
	floorPlanOptions,
	currentPlanName,
}) => {
	const [formData, setFormData] = useState({
		name: '',
		phoneNumber: '',
		email: '',
		floorPlan: currentPlanName || '',
		description: '',
		projectType: '',
		website: '', // honeypot
	});

	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');

	const handleInputChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleProjectTypeChange = (value) => {
		setFormData((prev) => ({ ...prev, projectType: value }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		setError('');
		setSuccess('');

		try {
			const response = await fetch('/api/submitContactForm', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});

			const result = await response.json();

			if (result.success) {
				if (typeof window !== 'undefined' && window.gtag) {
					window.gtag('event', 'form_submit', {
						project_type: formData.projectType || 'not_specified',
					});
				}

				// Show the address they typed, so a typo is caught while they
				// are still on the page.
				const sentTo = formData.email.trim();
				setFormData({
					name: '',
					phoneNumber: '',
					email: '',
					floorPlan: currentPlanName || '',
					description: '',
					projectType: '',
					website: '', // honeypot
				});
				setSuccess(
					`Message sent. A thank-you email is on its way to ${sentTo}. If you don't see it in a few minutes, check your junk folder and check that the address is right. If it's wrong, send your message again or text Jeff at (715) 887-2550.`,
				);
			} else {
				setError(result.message || 'Something went wrong. Try again.');
			}
		} catch (err) {
			setError(
				"Sorry, your message didn't go through. Please text or call Jeff at (715) 887-2550.",
			);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<ContactForm
			formHeading={formHeading}
			formNote={formNote}
			floorPlanOptions={floorPlanOptions}
			formData={formData}
			handleInputChange={handleInputChange}
			handleProjectTypeChange={handleProjectTypeChange}
			handleSubmit={handleSubmit}
			isLoading={isLoading}
			error={error}
			success={success}
		/>
	);
};

export default SubmitContactForm;
