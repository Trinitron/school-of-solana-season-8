//-------------------------------------------------------------------------------
///
/// TASK: Implement the remove comment functionality for the Twitter program
/// 
/// Requirements:
/// - Close the comment account and return rent to comment author
/// 
/// NOTE: No implementation logic is needed in the function body - this 
/// functionality is achieved entirely through account constraints!
/// 
///-------------------------------------------------------------------------------

use anchor_lang::prelude::*;
use anchor_lang::solana_program::hash::hash;

use crate::errors::TwitterError;
use crate::states::*;

pub fn remove_comment(_ctx: Context<RemoveCommentContext>) -> Result<()> {
    let comment_account = & _ctx.accounts.comment;
    comment_account.close(_ctx.accounts.comment_author.to_account_info())?;
    Ok(())
}

#[derive(Accounts)]
pub struct RemoveCommentContext<'info> {
    // TODO: Add required account constraints
    #[account(mut)]
    pub comment_author: Signer<'info>,
    #[account(mut, close = comment_author, constraint = comment.comment_author == *comment_author.key)]
    pub comment: Account<'info, Comment>,
}
